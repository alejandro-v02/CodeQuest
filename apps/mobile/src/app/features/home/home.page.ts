import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonModal, ViewWillEnter } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';
import { CoursesService } from '../../core/services/courses.service';
import type { LessonSummary, ModuleSummary, PathOverview } from '../../core/models/course.model';
import {
  DAILY_GOAL_OPTIONS,
  LANGUAGE_OPTIONS,
  type ProgrammingLanguageSlug,
} from '../../core/models/user.model';
import { LoadingBounceComponent } from '../../shared/components/loading-bounce/loading-bounce.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { LanguageBadgeComponent } from '../../shared/components/language-badge/language-badge.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { I18nService } from '../../core/services/i18n.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { ButtonLoaderComponent } from '../../shared/components/button-loader/button-loader.component';

// The curriculum (course titles, descriptions, module/lesson titles) is
// seeded in Spanish in the backend database — it's content, not UI chrome,
// so the i18n dictionary doesn't reach it. Course title/description and
// module titles are overridden client-side by language slug / exact title
// match; a module title with no match here just falls back to the raw
// (Spanish) text from the backend.
const MODULE_TITLE_KEYS: Record<string, string> = {
  Fundamentos: 'course.moduleFundamentos',
  'Entrada, salida y lógica': 'course.module.entradaSalida',
  'Cadenas de texto': 'course.module.cadenas',
  'Estructuras de datos': 'course.module.estructuras',
  'Funciones a fondo': 'course.module.funciones',
  'Errores y depuración': 'course.module.errores',
  'Mini proyectos': 'course.module.proyectos',
  // TypeScript
  'Tipos en profundidad': 'course.module.tiposProfundidad',
  'Funciones y genéricos': 'course.module.funcionesGenericos',
  'Objetos y clases': 'course.module.objetosClases',
  'Texto y colecciones': 'course.module.textoColecciones',
  'Asincronía y utilidades': 'course.module.asincroniaUtilidades',
  // C++
  'Cadenas y entrada': 'course.module.cadenasEntrada',
  'Funciones y memoria': 'course.module.funcionesMemoria',
  Clases: 'course.module.clases',
  'Colecciones y algoritmos': 'course.module.coleccionesAlgoritmos',
  'C++ moderno': 'course.module.cppModerno',
};

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    IonContent,
    IonButton,
    IonIcon,
    IonModal,
    LoadingBounceComponent,
    PageHeaderComponent,
    LanguageBadgeComponent,
    EmptyStateComponent,
    TranslatePipe,
    ButtonLoaderComponent,
  ],
})
export class HomePage implements ViewWillEnter {
  private readonly authService = inject(AuthService);
  private readonly coursesService = inject(CoursesService);
  private readonly router = inject(Router);
  private readonly i18n = inject(I18nService);

  readonly path = signal<PathOverview | null>(null);
  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);
  readonly isOffline = signal(false);

  readonly languages = LANGUAGE_OPTIONS;
  readonly dailyGoals = DAILY_GOAL_OPTIONS;
  readonly isSettingsOpen = signal(false);
  readonly selectedLanguage = signal<ProgrammingLanguageSlug | null>(null);
  readonly selectedGoal = signal<number | null>(null);
  readonly isSavingPreferences = signal(false);

  // Ionic's IonicRouteStrategy (app.config.ts) caches and reuses this page's
  // component instance instead of recreating it, so the constructor only
  // ever runs once per app session — a second login/account would keep
  // showing the first account's path. ionViewWillEnter fires on every
  // activation regardless, so the path is reloaded for whoever is logged in.
  ionViewWillEnter(): void {
    void this.loadPath();
  }

  async loadPath(): Promise<void> {
    const language = this.authService.currentUser()?.preferredLanguage;
    if (!language) {
      this.isLoading.set(false);
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    try {
      this.path.set(await this.coursesService.getPath(language));
      this.isOffline.set(this.coursesService.isOffline());
    } catch {
      this.errorMessage.set(this.i18n.t('home.errors.loadPathFailed'));
    } finally {
      this.isLoading.set(false);
    }
  }

  openLesson(lesson: LessonSummary): void {
    if (lesson.status === 'locked') {
      return;
    }
    void this.router.navigateByUrl(`/lesson/${lesson.id}`);
  }

  openPractice(): void {
    void this.router.navigateByUrl('/practice');
  }

  currentLanguage(): ProgrammingLanguageSlug | null {
    return this.authService.currentUser()?.preferredLanguage ?? null;
  }

  currentGoal(): number | null {
    return this.authService.currentUser()?.dailyGoalMinutes ?? null;
  }

  hasPreferenceChanges(): boolean {
    return this.selectedLanguage() !== this.currentLanguage() || this.selectedGoal() !== this.currentGoal();
  }

  openSettings(): void {
    this.selectedLanguage.set(this.currentLanguage());
    this.selectedGoal.set(this.currentGoal());
    this.isSettingsOpen.set(true);
  }

  closeSettings(): void {
    this.isSettingsOpen.set(false);
  }

  async savePreferences(): Promise<void> {
    const language = this.selectedLanguage();
    const goal = this.selectedGoal();
    if (!language || !goal || !this.hasPreferenceChanges() || this.isSavingPreferences()) {
      return;
    }

    this.isSavingPreferences.set(true);
    try {
      const languageChanged = language !== this.currentLanguage();
      await this.authService.updatePreferences(language, goal);
      this.isSettingsOpen.set(false);
      if (languageChanged) {
        await this.loadPath();
      }
    } finally {
      this.isSavingPreferences.set(false);
    }
  }

  async logout(): Promise<void> {
    this.isSettingsOpen.set(false);
    await this.authService.logout();
    await this.router.navigateByUrl('/auth/login');
  }

  statusIcon(status: LessonSummary['status']): string {
    switch (status) {
      case 'completed':
        return 'checkmark-circle';
      case 'locked':
        return 'lock-closed';
      default:
        return 'ellipse-outline';
    }
  }

  completedLessons(overview: PathOverview): number {
    return overview.modules
      .flatMap((module) => module.lessons)
      .filter((lesson) => lesson.status === 'completed').length;
  }

  totalLessons(overview: PathOverview): number {
    return overview.modules.flatMap((module) => module.lessons).length;
  }

  progressPercent(overview: PathOverview): number {
    const total = this.totalLessons(overview);
    return total === 0 ? 0 : Math.round((this.completedLessons(overview) / total) * 100);
  }

  pathTitle(overview: PathOverview): string {
    return this.i18n.t(`course.${overview.languageSlug}.title`);
  }

  pathDescription(overview: PathOverview): string {
    return this.i18n.t(`course.${overview.languageSlug}.description`);
  }

  moduleTitle(module: ModuleSummary): string {
    const key = MODULE_TITLE_KEYS[module.title];
    return key ? this.i18n.t(key) : module.title;
  }

  progressMessage(overview: PathOverview): string {
    const percent = this.progressPercent(overview);
    if (percent === 0) {
      return this.i18n.t('home.progress.start');
    }
    if (percent === 100) {
      return this.i18n.t('home.progress.complete');
    }
    if (percent >= 50) {
      return this.i18n.t('home.progress.onTrack');
    }
    return this.i18n.t('home.progress.keepGoing');
  }
}
