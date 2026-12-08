/**
 * Controlador da Sala de Aula do Curso Avançado (avancado.html) — TagsInfor
 */
document.addEventListener('DOMContentLoaded', async () => {
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    const openSidebar = () => {
        if (sidebar) sidebar.classList.add('open');
        if (overlay) overlay.classList.add('show');
    };
    const closeSidebar = () => {
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('show');
    };

    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
        });
    }
    if (overlay) overlay.addEventListener('click', closeSidebar);

    const student = window.CourseBackend ? window.CourseBackend.getCurrentStudent() : null;
    if (!student) {
        window.location.href = window.CourseBackend ? window.CourseBackend.pageUrl('index', 'login=1') : '/?login=1';
        return;
    }

    const esc = (v) =>
        window.CourseBackend && window.CourseBackend.escapeHtml
            ? window.CourseBackend.escapeHtml(v)
            : String(v || '');

    const nameEl = document.getElementById('adv-student-name');
    if (nameEl && student.nome) {
        nameEl.innerHTML = `<i class="fa-solid fa-circle-user"></i> ${esc(student.nome.split(' ')[0])}`;
    }

    const btnLogout = document.getElementById('btn-logout-adv');
    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            window.CourseBackend.logoutStudent();
            window.location.href = window.CourseBackend.pageUrl('index');
        });
    }

    const access = await window.CourseBackend.checkCourseAccess();
    const viewLesson = document.getElementById('view-lesson');
    const viewLocked = document.getElementById('view-locked-course');

    if (access.acesso_avancado) {
        if (viewLocked) viewLocked.style.display = 'none';
        if (viewLesson) viewLesson.classList.add('view-section-visible');
    } else {
        if (viewLesson) viewLesson.classList.remove('view-section-visible');
        if (viewLocked) viewLocked.style.display = 'block';
        const welcomeTitle = document.getElementById('locked-welcome-title');
        if (welcomeTitle && student.nome) {
            welcomeTitle.textContent = `Olá, ${student.nome.split(' ')[0]}! Acesso Exclusivo para Alunos Matriculados`;
        }
    }

    if (window.CourseBackend && window.CourseBackend.startInactivityMonitor) {
        window.CourseBackend.startInactivityMonitor({
            role: 'student',
            isSessionActiveFn: () => Boolean(window.CourseBackend.getCurrentStudent()),
            onLogoutFn: () => {
                window.CourseBackend.logoutStudent();
                window.location.href = window.CourseBackend.pageUrl('index', 'login=1&motivo=inatividade');
            }
        });
    }
});
