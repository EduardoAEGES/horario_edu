/* ================================================
   HORARIO EDUARDO - Schedule Viewer JS
   ================================================ */

(function () {
    'use strict';

    // ===== COURSE DATA (from Google Spreadsheet) =====
    const INITIAL_COURSES = [
        {
            id: 'c1',
            carga: '3338',
            curso: 'AUDITORÍA',
            seccion: '611D',
            modulo: '1',
            nrc: '1542',
            horas: 5,
            turno: 'D',
            sede: 'AQP',
            ciclo: 'VI',
            modalidad: 'VIRTUAL',
            dias: ['MARTES', 'VIERNES'],
            horarios: { 'MARTES': '10:45-13:00', 'VIERNES': '12:15-13:45' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c2',
            carga: '3338',
            curso: 'CÁLCULO FINANCIERO Y TRIBUTARIO PARA DECLARACIÓN JURADA ANUAL',
            seccion: '611D',
            modulo: '2',
            nrc: '1392',
            horas: 10,
            turno: 'D',
            sede: 'AQP',
            ciclo: 'VI',
            modalidad: 'PRESENCIAL',
            dias: ['MIERCOLES', 'VIERNES'],
            horarios: { 'MIERCOLES': '10:45-14:30', 'VIERNES': '10:45-14:30' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c3',
            carga: '3338',
            curso: 'CÁLCULO FINANCIERO Y TRIBUTARIO PARA DECLARACIÓN JURADA ANUAL',
            seccion: '613N',
            modulo: '2',
            nrc: '1394',
            horas: 10,
            turno: 'N',
            sede: 'AQP',
            ciclo: 'VI',
            modalidad: 'PRESENCIAL',
            dias: ['LUNES', 'MIERCOLES'],
            horarios: { 'LUNES': '18:15-22:00', 'MIERCOLES': '18:15-22:00' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c4',
            carga: '3338',
            curso: 'CONTABILIDAD GERENCIAL',
            seccion: '611D',
            modulo: '1',
            nrc: '1563',
            horas: 5,
            turno: 'D',
            sede: 'AQP',
            ciclo: 'VI',
            modalidad: 'VIRTUAL',
            dias: ['MIERCOLES', 'VIERNES'],
            horarios: { 'MIERCOLES': '10:45-13:00', 'VIERNES': '10:45-12:15' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c5',
            carga: '3338',
            curso: 'EXPERIENCIA FORMATIVA EN SITUACIÓN REAL DE TRABAJO',
            seccion: '611D',
            modulo: '2',
            nrc: '1407',
            horas: 2,
            turno: 'D',
            sede: 'AQP',
            ciclo: 'VI',
            modalidad: 'PRESENCIAL',
            dias: ['JUEVES'],
            horarios: { 'JUEVES': '12:15-13:45' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c6',
            carga: '3338',
            curso: 'GESTIÓN DE COSTOS',
            seccion: '310M',
            modulo: '2',
            nrc: '833',
            horas: 8,
            turno: 'M',
            sede: 'AQP',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['MARTES', 'VIERNES'],
            horarios: { 'MARTES': '07:00-10:45', 'VIERNES': '07:00-09:15' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c7',
            carga: '3338',
            curso: 'SISTEMAS CONTABLES INTEGRADOS',
            seccion: '417M',
            modulo: '1',
            nrc: '1011',
            horas: 10,
            turno: 'M',
            sede: 'AQP',
            ciclo: 'IV',
            modalidad: 'PRESENCIAL',
            dias: ['LUNES', 'MIERCOLES'],
            horarios: { 'LUNES': '07:00-10:45', 'MIERCOLES': '07:00-10:45' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c8',
            carga: '3338',
            curso: 'SISTEMAS DE PROCESOS CONTABLES',
            seccion: '310M',
            modulo: '1',
            nrc: '839',
            horas: 10,
            turno: 'M',
            sede: 'AQP',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['JUEVES', 'VIERNES'],
            horarios: { 'JUEVES': '07:00-10:45', 'VIERNES': '07:00-10:45' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c9',
            carga: '4444',
            curso: 'MATEMÁTICAS APLICADAS',
            seccion: '001M',
            modulo: '1',
            nrc: '1',
            horas: 4,
            turno: 'M',
            sede: 'TJ',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['LUNES'],
            horarios: { 'LUNES': '09:45-13:00' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: 'Dos bloques: 09:45-10:30 y 10:45-13:00',
            custom: false
        },
        {
            id: 'c10',
            carga: '4444',
            curso: 'ANÁLISIS DE COSTOS Y PRESUPUESTOS',
            seccion: '003T',
            modulo: '1',
            nrc: '1',
            horas: 10,
            turno: 'M',
            sede: 'TJ',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['MARTES', 'JUEVES'],
            horarios: { 'MARTES': '17:00-19:15', 'JUEVES': '14:30-16:45' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c11',
            carga: '4444',
            curso: 'INVESTIGACIÓN CUANTITATIVA',
            seccion: '002T',
            modulo: '1',
            nrc: '1',
            horas: 10,
            turno: 'M',
            sede: 'TJ',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['MARTES', 'MIERCOLES'],
            horarios: { 'MARTES': '14:30-16:45', 'MIERCOLES': '15:15-16:45' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c12',
            carga: '4444',
            curso: 'MATEMÁTICAS APLICADAS',
            seccion: '001M',
            modulo: '2',
            nrc: '1',
            horas: 4,
            turno: 'M',
            sede: 'TJ',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['LUNES'],
            horarios: { 'LUNES': '09:45-13:00' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: 'Dos bloques: 09:45-10:30 y 10:45-13:00',
            custom: false
        },
        {
            id: 'c13',
            carga: '4444',
            curso: 'ANÁLISIS DE COSTOS Y PRESUPUESTOS',
            seccion: '003T',
            modulo: '2',
            nrc: '1',
            horas: 10,
            turno: 'M',
            sede: 'TJ',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['MARTES', 'JUEVES'],
            horarios: { 'MARTES': '17:00-19:15', 'JUEVES': '14:30-16:45' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c14',
            carga: '4444',
            curso: 'INVESTIGACIÓN CUANTITATIVA',
            seccion: '002T',
            modulo: '2',
            nrc: '1',
            horas: 10,
            turno: 'M',
            sede: 'TJ',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['MARTES', 'MIERCOLES'],
            horarios: { 'MARTES': '14:30-16:45', 'MIERCOLES': '15:15-16:45' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c15',
            carga: '5555',
            curso: 'TALLER CLOWN',
            seccion: '002C',
            modulo: '1',
            nrc: '1',
            horas: 4,
            turno: 'M',
            sede: 'OTROS',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['SABADO'],
            horarios: { 'SABADO': '17:30-20:30' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c16',
            carga: '5555',
            curso: 'CLASES DE BAILE',
            seccion: '001B',
            modulo: '1',
            nrc: '1',
            horas: 4,
            turno: 'M',
            sede: 'OTROS',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['SABADO'],
            horarios: { 'SABADO': '15:00-16:30' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c17',
            carga: '5555',
            curso: 'TALLER CLOWN',
            seccion: '002C',
            modulo: '2',
            nrc: '1',
            horas: 4,
            turno: 'M',
            sede: 'OTROS',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['SABADO'],
            horarios: { 'SABADO': '17:30-20:30' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c18',
            carga: '5555',
            curso: 'CLASES DE BAILE',
            seccion: '001B',
            modulo: '2',
            nrc: '1',
            horas: 4,
            turno: 'M',
            sede: 'OTROS',
            ciclo: 'III',
            modalidad: 'PRESENCIAL',
            dias: ['SABADO'],
            horarios: { 'SABADO': '15:00-16:30' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        },
        {
            id: 'c19',
            carga: '3338',
            curso: 'EXPERIENCIA FORMATIVA EN SITUACIÓN REAL DE TRABAJO',
            seccion: '613N',
            modulo: '2',
            nrc: '1409',
            horas: 2,
            turno: 'M',
            sede: 'AQP',
            ciclo: 'VI',
            modalidad: 'PRESENCIAL',
            dias: ['VIERNES'],
            horarios: { 'VIERNES': '20:30-22:00' },
            area: 'AGREGADO MANUALMENTE',
            salon: '',
            docente: '',
            notas: '',
            custom: false
        }
    ];

    // ===== COLOR PALETTE =====
    const COLORS = ['blue', 'purple', 'green', 'orange', 'pink', 'amber', 'cyan'];
    const courseColorMap = {};
    let colorIndex = 0;

    function getCourseColor(courseName) {
        if (!courseColorMap[courseName]) {
            courseColorMap[courseName] = COLORS[colorIndex % COLORS.length];
            colorIndex++;
        }
        return courseColorMap[courseName];
    }

    // ===== DAYS =====
    const DAYS_ORDER = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO'];
    const DAYS_LABELS = {
        'LUNES': 'Lunes',
        'MARTES': 'Martes',
        'MIERCOLES': 'Miércoles',
        'JUEVES': 'Jueves',
        'VIERNES': 'Viernes',
        'SABADO': 'Sábado'
    };

    const TURNO_LABELS = { 'M': 'Mañana', 'D': 'Diurno', 'N': 'Noche', 'T': 'Tarde' };

    // ===== STATE =====
    let courses = [];
    let currentModule = 'all';
    let currentView = 'semana';
    let selectedCourseId = null;

    // ===== INIT =====
    function init() {
        loadCourses();
        bindEvents();
        render();
    }

    // ===== STORAGE =====
    function loadCourses() {
        const saved = localStorage.getItem('horario_eduardo_courses');
        if (saved) {
            try {
                courses = JSON.parse(saved);
            } catch (e) {
                courses = [...INITIAL_COURSES];
                saveCourses();
            }
        } else {
            courses = [...INITIAL_COURSES];
            saveCourses();
        }
    }

    function saveCourses() {
        localStorage.setItem('horario_eduardo_courses', JSON.stringify(courses));
    }

    // ===== FILTERING =====
    function getFilteredCourses() {
        if (currentModule === 'all') return courses;
        return courses.filter(c => c.modulo === currentModule);
    }

    // ===== EVENTS =====
    function bindEvents() {
        // Module filter tabs
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentModule = tab.dataset.module;
                render();
            });
        });

        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentView = btn.dataset.view;
                toggleView();
            });
        });

        // FAB
        document.getElementById('fab-add').addEventListener('click', openAddModal);

        // Modal close
        document.getElementById('modal-close').addEventListener('click', closeAddModal);
        document.getElementById('btn-cancel').addEventListener('click', closeAddModal);
        document.getElementById('modal-overlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeAddModal();
        });

        // Detail modal close
        document.getElementById('detail-close').addEventListener('click', closeDetailModal);
        document.getElementById('detail-overlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeDetailModal();
        });

        // Delete button
        document.getElementById('btn-delete').addEventListener('click', deleteCourse);

        // Form submit
        document.getElementById('add-course-form').addEventListener('submit', handleAddCourse);

        // Days picker - generate time slots
        document.querySelectorAll('#days-picker input[type="checkbox"]').forEach(cb => {
            cb.addEventListener('change', updateTimeSlots);
        });
    }

    // ===== RENDERING =====
    function render() {
        renderStats();
        renderWeekView();
        renderListView();
    }

    function renderStats() {
        const filtered = getFilteredCourses();
        const totalCursos = filtered.length;
        const totalHoras = filtered.reduce((sum, c) => sum + (c.horas || 0), 0);
        const sedes = new Set(filtered.map(c => c.sede)).size;

        animateNumber(document.querySelector('#stat-cursos .stat-number'), totalCursos);
        animateNumber(document.querySelector('#stat-horas .stat-number'), totalHoras);
        animateNumber(document.querySelector('#stat-sedes .stat-number'), sedes);
    }

    function animateNumber(el, target) {
        const current = parseInt(el.textContent) || 0;
        if (current === target) return;
        
        const duration = 400;
        const steps = 20;
        const increment = (target - current) / steps;
        let step = 0;

        const interval = setInterval(() => {
            step++;
            if (step >= steps) {
                el.textContent = target;
                clearInterval(interval);
            } else {
                el.textContent = Math.round(current + increment * step);
            }
        }, duration / steps);
    }

    function renderWeekView() {
        const container = document.getElementById('week-view');
        const filtered = getFilteredCourses();
        let html = '';

        DAYS_ORDER.forEach(day => {
            const dayCourses = filtered.filter(c => c.dias.includes(day));
            
            // Sort by start time
            dayCourses.sort((a, b) => {
                const timeA = a.horarios[day] || '';
                const timeB = b.horarios[day] || '';
                return timeA.localeCompare(timeB);
            });

            html += `<div class="day-section">`;
            html += `<div class="day-header">`;
            html += `<span class="day-name">${DAYS_LABELS[day]}</span>`;
            if (dayCourses.length > 0) {
                html += `<span class="day-count">${dayCourses.length} ${dayCourses.length === 1 ? 'curso' : 'cursos'}</span>`;
            }
            html += `</div>`;

            if (dayCourses.length === 0) {
                html += `<div class="no-courses-day">Sin clases este día</div>`;
            } else {
                dayCourses.forEach(course => {
                    html += renderCourseCard(course, day);
                });
            }

            html += `</div>`;
        });

        container.innerHTML = html;

        // Bind click events
        container.querySelectorAll('.course-card').forEach(card => {
            card.addEventListener('click', () => {
                openDetailModal(card.dataset.id);
            });
        });
    }

    function renderCourseCard(course, day) {
        const color = getCourseColor(course.curso);
        const time = course.horarios[day] || '';
        const modClass = course.modulo === '1' ? 'mod-1' : 'mod-2';

        let timeDisplay = '';
        if (time) {
            // Extract type (PRE/VIR) if present
            const cleaned = time.replace(/^(PRE|VIR)\s*/, '');
            timeDisplay = cleaned;
        }

        const modalidadChip = course.modalidad === 'VIRTUAL'
            ? `<span class="meta-chip virtual-chip">🖥 Virtual</span>`
            : `<span class="meta-chip presencial-chip">🏫 Presencial</span>`;

        let extraHtml = '';
        const extras = [];
        if (course.salon) extras.push(`🏛 ${course.salon}`);
        if (course.docente) extras.push(`👤 ${course.docente}`);
        if (course.notas) extras.push(`📝 ${course.notas}`);

        if (extras.length > 0) {
            extraHtml = `<div class="course-extra">`;
            extras.forEach(ex => {
                extraHtml += `<span class="extra-chip">${ex}</span>`;
            });
            extraHtml += `</div>`;
        }

        return `
            <div class="course-card" data-color="${color}" data-id="${course.id}">
                <span class="course-module-badge ${modClass}">Mód ${course.modulo}</span>
                <div class="course-name">${course.curso}</div>
                <div class="course-meta">
                    ${timeDisplay ? `<span class="meta-chip time-chip">🕐 ${timeDisplay}</span>` : ''}
                    ${modalidadChip}
                    <span class="meta-chip">📍 ${course.sede}</span>
                    <span class="meta-chip">§ ${course.seccion}</span>
                </div>
                ${extraHtml}
            </div>
        `;
    }

    function renderListView() {
        const container = document.getElementById('list-view');
        const filtered = getFilteredCourses();

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="empty-state-icon">📭</span>
                    <p class="empty-state-text">No hay cursos para este módulo.<br>Presiona + para agregar uno.</p>
                </div>
            `;
            return;
        }

        // Group by sede
        const groups = {};
        filtered.forEach(c => {
            if (!groups[c.sede]) groups[c.sede] = [];
            groups[c.sede].push(c);
        });

        let html = '';
        Object.keys(groups).sort().forEach(sede => {
            html += `<div class="list-group-title">📍 ${sede}</div>`;
            groups[sede].forEach(course => {
                const color = getCourseColor(course.curso);
                const modClass = course.modulo === '1' ? 'mod-1' : 'mod-2';

                html += `
                    <div class="list-course-card" data-color="${color}" data-id="${course.id}">
                        <span class="course-module-badge ${modClass}">Mód ${course.modulo}</span>
                        <div class="list-course-name">${course.curso}</div>
                        <div class="course-meta">
                            <span class="meta-chip">${course.modalidad === 'VIRTUAL' ? '🖥 Virtual' : '🏫 Presencial'}</span>
                            <span class="meta-chip">§ ${course.seccion}</span>
                            <span class="meta-chip">${TURNO_LABELS[course.turno] || course.turno}</span>
                            <span class="meta-chip">Ciclo ${course.ciclo}</span>
                            ${course.horas ? `<span class="meta-chip">${course.horas}h</span>` : ''}
                        </div>
                        <div class="list-course-days">
                            ${course.dias.map(d => {
                                const t = course.horarios[d] || '';
                                return `<span class="day-badge">${DAYS_LABELS[d] || d} ${t ? '· ' + t : ''}</span>`;
                            }).join('')}
                        </div>
                    </div>
                `;
            });
        });

        container.innerHTML = html;

        container.querySelectorAll('.list-course-card').forEach(card => {
            card.addEventListener('click', () => {
                openDetailModal(card.dataset.id);
            });
        });
    }

    function toggleView() {
        const weekView = document.getElementById('week-view');
        const listView = document.getElementById('list-view');

        if (currentView === 'semana') {
            weekView.classList.add('active');
            listView.classList.remove('active');
        } else {
            weekView.classList.remove('active');
            listView.classList.add('active');
        }
    }

    // ===== ADD COURSE MODAL =====
    function openAddModal() {
        document.getElementById('modal-overlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeAddModal() {
        document.getElementById('modal-overlay').classList.remove('active');
        document.body.style.overflow = '';
        document.getElementById('add-course-form').reset();
        document.getElementById('time-slots-container').innerHTML = '';
    }

    function updateTimeSlots() {
        const container = document.getElementById('time-slots-container');
        const checked = Array.from(document.querySelectorAll('#days-picker input:checked'));
        
        if (checked.length === 0) {
            container.innerHTML = '';
            return;
        }

        let html = '';
        checked.forEach(cb => {
            const day = cb.value;
            const label = DAYS_LABELS[day] || day;
            html += `
                <div class="time-slot-group" data-day="${day}">
                    <div class="time-slot-title">⏰ Horario - ${label}</div>
                    <div class="time-slot-row">
                        <input type="time" class="time-start" data-day="${day}" value="07:00">
                        <span>a</span>
                        <input type="time" class="time-end" data-day="${day}" value="10:45">
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    }

    function handleAddCourse(e) {
        e.preventDefault();

        const curso = document.getElementById('input-curso').value.trim().toUpperCase();
        const seccion = document.getElementById('input-seccion').value.trim() || 'SIN';
        const modulo = document.getElementById('input-modulo').value;
        const sede = document.getElementById('input-sede').value;
        const modalidad = document.getElementById('input-modalidad').value;
        const turno = document.getElementById('input-turno').value;
        const ciclo = document.getElementById('input-ciclo').value.trim() || '-';
        const nrc = document.getElementById('input-nrc').value.trim() || '-';
        const horas = parseInt(document.getElementById('input-horas').value) || 0;
        const salon = document.getElementById('input-salon').value.trim();
        const docente = document.getElementById('input-docente').value.trim();
        const notas = document.getElementById('input-notas').value.trim();

        const checkedDays = Array.from(document.querySelectorAll('#days-picker input:checked')).map(cb => cb.value);

        if (checkedDays.length === 0) {
            showToast('⚠️ Selecciona al menos un día');
            return;
        }

        // Collect time slots
        const horarios = {};
        checkedDays.forEach(day => {
            const startInput = document.querySelector(`.time-start[data-day="${day}"]`);
            const endInput = document.querySelector(`.time-end[data-day="${day}"]`);
            if (startInput && endInput) {
                horarios[day] = `${startInput.value}-${endInput.value}`;
            }
        });

        const newCourse = {
            id: 'custom_' + Date.now(),
            carga: '',
            curso,
            seccion,
            modulo,
            nrc,
            horas,
            turno,
            sede,
            ciclo,
            modalidad,
            dias: checkedDays,
            horarios,
            area: 'AGREGADO POR USUARIO',
            salon,
            docente,
            notas,
            custom: true
        };

        courses.push(newCourse);
        saveCourses();
        closeAddModal();
        render();
        showToast('✅ Curso agregado correctamente');
    }

    // ===== DETAIL MODAL =====
    function openDetailModal(courseId) {
        selectedCourseId = courseId;
        const course = courses.find(c => c.id === courseId);
        if (!course) return;

        document.getElementById('detail-title').textContent = course.curso;
        
        const body = document.getElementById('detail-body');
        let html = '';

        const rows = [
            { label: 'Sección', value: course.seccion },
            { label: 'Módulo', value: `Módulo ${course.modulo}` },
            { label: 'NRC', value: course.nrc },
            { label: 'Sede', value: course.sede },
            { label: 'Modalidad', value: course.modalidad },
            { label: 'Turno', value: TURNO_LABELS[course.turno] || course.turno },
            { label: 'Ciclo', value: course.ciclo },
            { label: 'Horas', value: course.horas ? `${course.horas} hrs/semana` : '-' },
        ];

        // Days with times
        const daysStr = course.dias.map(d => {
            const time = course.horarios[d] || '';
            return `${DAYS_LABELS[d] || d}${time ? ' · ' + time : ''}`;
        }).join('<br>');
        rows.push({ label: 'Horario', value: daysStr });

        if (course.salon) rows.push({ label: 'Salón', value: course.salon });
        if (course.docente) rows.push({ label: 'Docente', value: course.docente });
        if (course.notas) rows.push({ label: 'Notas', value: course.notas });

        rows.forEach(row => {
            html += `
                <div class="detail-row">
                    <span class="detail-label">${row.label}</span>
                    <span class="detail-value">${row.value}</span>
                </div>
            `;
        });

        body.innerHTML = html;

        // Show/hide delete for custom courses or all
        document.getElementById('btn-delete').style.display = 'flex';

        document.getElementById('detail-overlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeDetailModal() {
        document.getElementById('detail-overlay').classList.remove('active');
        document.body.style.overflow = '';
        selectedCourseId = null;
    }

    function deleteCourse() {
        if (!selectedCourseId) return;
        
        const course = courses.find(c => c.id === selectedCourseId);
        if (!course) return;

        if (!confirm(`¿Eliminar "${course.curso}"?`)) return;

        courses = courses.filter(c => c.id !== selectedCourseId);
        saveCourses();
        closeDetailModal();
        render();
        showToast('🗑 Curso eliminado');
    }

    // ===== TOAST =====
    function showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    // ===== START =====
    document.addEventListener('DOMContentLoaded', init);
})();
