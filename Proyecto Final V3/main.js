document.addEventListener('DOMContentLoaded', () => {
  
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileServicesBtn = document.getElementById('mobileServicesBtn');
  const mobileServicesMenu = document.getElementById('mobileServicesMenu');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
  if (mobileServicesBtn) {
    mobileServicesBtn.addEventListener('click', () => {
      mobileServicesMenu.classList.toggle('hidden');
    });
  }

  
  const servicesDropdownBtn = document.querySelector('.dropdown > button');
  const servicesDropdownMenu = document.querySelector('.dropdown-menu');

  if (servicesDropdownBtn && servicesDropdownMenu) {
    servicesDropdownBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      servicesDropdownMenu.classList.toggle('hidden');
    });

    document.addEventListener('click', function(e) {
      if (!servicesDropdownBtn.contains(e.target) && !servicesDropdownMenu.contains(e.target)) {
        servicesDropdownMenu.classList.add('hidden');
      }
    });

    const dropdownContainer = document.querySelector('.dropdown');
    dropdownContainer.addEventListener('mouseenter', () => {
      servicesDropdownMenu.classList.remove('hidden');
    });
    dropdownContainer.addEventListener('mouseleave', () => {
      servicesDropdownMenu.classList.add('hidden');
    });
  }

  
  const servicios = [
    {
      id: 'cardio',
      nombre: 'Cardiología',
      descripcion: 'Tecnología de vanguardia para el cuidado de tu corazón.',
      icono: 'fa-heart-pulse',
      imagen: 'C1.jpg',
      caracteristicas: ['Electrocardiograma', 'Ecocardiograma Doppler', 'Prueba de esfuerzo', 'Holter 24/48h']
    },
    {
      id: 'pedia',
      nombre: 'Pediatría',
      descripcion: 'Atención integral para el desarrollo saludable de tus hijos.',
      icono: 'fa-children',
      imagen: 'P2.jpg',
      caracteristicas: ['Consulta externa', 'Control de niño sano', 'Vacunación', 'Urgencias 24/7']
    },
    {
      id: 'emerg',
      nombre: 'Emergencias 24/7',
      descripcion: 'Respuesta inmediata en situaciones críticas.',
      icono: 'fa-truck-medical',
      imagen: 'E1.jpg',
      caracteristicas: ['Triage inmediato', 'Sala de reanimación', 'Laboratorio urgente', 'Ambulancias']
    }
  ];

  
  const doctores = [
    {
      id: 'garcia',
      nombre: 'Dr. PugJG',
      especialidad: 'Cardiología Intervencionista',
      experiencia: 18,
      educacion: 'Universidad Nacional Autónoma de México, Especialidad en Cardiología en el Instituto Nacional de Cardiología.',
      bio: 'Fellow en Intervencionismo en el Hospital Clínic de Barcelona. Más de 25 publicaciones indexadas.',
      foto: 'Pug1.png',
      horario: 'Lunes a Viernes 9:00 - 15:00',
      certificaciones: 'Consejo Mexicano de Cardiología, Miembro ESC'
    },
    {
      id: 'martinez',
      nombre: 'Dra. PugAN',
      especialidad: 'Cardiología Pediátrica',
      experiencia: 12,
      educacion: 'Universidad Autónoma de Guadalajara, subespecialidad en el Hospital Infantil de México.',
      bio: 'Especialista en cardiopatías congénitas. Atención personalizada para los más pequeños.',
      foto: 'Pug2.png',
      horario: 'Lunes, Miércoles y Viernes 8:00 - 14:00',
      certificaciones: 'Certificada por el Consejo Mexicano de Cardiología Pediátrica'
    },
    {
      id: 'rodriguez',
      nombre: 'Dr. PugCR',
      especialidad: 'Pediatría General',
      experiencia: 22,
      educacion: 'Universidad de Guadalajara, Maestría en Salud Pública.',
      bio: 'Enfoque en nutrición infantil y desarrollo. Amplia experiencia en atención primaria.',
      foto: 'Pug3.png',
      horario: 'Martes a Jueves 10:00 - 18:00',
      certificaciones: 'Certificado por el Consejo Mexicano de Pediatría'
    },
    {
      id: 'lopez',
      nombre: 'Dra. PugLL',
      especialidad: 'Medicina de Emergencias',
      experiencia: 10,
      educacion: 'Universidad Anáhuac, Especialidad en Medicina de Urgencias.',
      bio: 'Manejo de trauma y urgencias críticas. Certificaciones ATLS, ACLS, PALS.',
      foto: 'Pug4.png',
      horario: 'Turnos rotativos 24/7',
      certificaciones: 'ATLS, ACLS, PALS'
    }
  ];

  
  const featuredContainer = document.getElementById('featuredServicesContainer');
  if (featuredContainer) {
    featuredContainer.innerHTML = '';
    servicios.forEach(serv => {
      const card = document.createElement('div');
      card.className = 'group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-[#E8D5C4] overflow-hidden';

      let iconoHtml;
      if (serv.id === 'pedia') {
        iconoHtml = '<img src="P1.png" alt="Pediatría" class="w-full h-full object-cover rounded-2xl">';
      } else {
        iconoHtml = '<i class="fas ' + serv.icono + '"></i>';
      }

      card.innerHTML = `
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] to-[#2A3B4C] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
        <div class="w-16 h-16 bg-[#2A3B4C] bg-opacity-5 rounded-2xl flex items-center justify-center mb-6 text-[#2A3B4C] text-3xl overflow-hidden">
          ${iconoHtml}
        </div>
        <h3 class="text-2xl font-bold text-[#2A3B4C] mb-3 font-['Cormorant_Garamond']">${serv.nombre}</h3>
        <p class="text-[#5A6B7C] leading-relaxed mb-6">${serv.descripcion}</p>
        <a href="${serv.id === 'cardio' ? 'cardiology.html' : (serv.id === 'pedia' ? 'pediatrics.html' : 'emergency.html')}" class="inline-flex items-center gap-2 text-[#D4AF37] font-semibold group-hover:gap-3 transition-all">
          <span>Descubrir</span>
          <i class="fas fa-arrow-right text-sm group-hover:translate-x-1 transition-transform"></i>
        </a>
      `;
      featuredContainer.appendChild(card);
    });
  }

  
  const featuredDoctors = document.getElementById('featuredDoctorsContainer');
  if (featuredDoctors) {
    featuredDoctors.innerHTML = '';
    doctores.slice(0, 4).forEach(doc => {
      const card = document.createElement('div');
      card.className = 'group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-[#E8D5C4]';
      card.innerHTML = `
        <div class="relative overflow-hidden aspect-[3/4] bg-gray-100">
          <img src="${doc.foto}" alt="${doc.nombre}" class="w-full h-full object-cover object-top transition duration-700 group-hover:scale-105">
          <div class="absolute inset-0 bg-gradient-to-t from-[#2A3B4C]/60 via-transparent to-transparent"></div>
        </div>
        <div class="p-6 text-center">
          <h3 class="font-bold text-xl text-[#2A3B4C] font-['Cormorant_Garamond']">${doc.nombre}</h3>
          <p class="text-[#D4AF37] font-medium text-sm mb-2">${doc.especialidad}</p>
          <div class="flex justify-center items-center gap-2 text-[#5A6B7C] text-sm mb-4">
            <i class="fas fa-briefcase text-[#D4AF37]"></i>
            <span>${doc.experiencia} años exp.</span>
          </div>
          <a href="doctors.html#${doc.id}" class="inline-flex items-center gap-2 text-[#D4AF37] font-semibold text-sm hover:gap-3 transition-all">
            Ver perfil completo
            <i class="fas fa-arrow-right text-xs"></i>
          </a>
        </div>
      `;
      featuredDoctors.appendChild(card);
    });
  }

 
  const doctorsGrid = document.getElementById('doctorsGrid');
  if (doctorsGrid) {
    doctorsGrid.innerHTML = '';
    doctores.forEach(doc => {
      const card = document.createElement('div');
      card.id = doc.id;
      card.className = 'bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col md:flex-row border border-[#E8D5C4]';
      card.innerHTML = `
        <div class="md:w-1/3">
          <img src="${doc.foto}" alt="${doc.nombre}" class="w-full h-64 md:h-full object-cover object-top">
        </div>
        <div class="p-6 md:w-2/3">
          <h2 class="text-2xl font-bold text-[#2A3B4C] font-['Cormorant_Garamond']">${doc.nombre}</h2>
          <p class="text-[#D4AF37] font-medium mb-3">${doc.especialidad}</p>
          <div class="space-y-2 text-sm text-[#5A6B7C] mb-4">
            <p><i class="fas fa-briefcase w-5 text-[#D4AF37]"></i> ${doc.experiencia} años de experiencia</p>
            <p><i class="fas fa-graduation-cap w-5 text-[#D4AF37]"></i> ${doc.educacion}</p>
          </div>
          <button class="text-[#D4AF37] font-semibold hover:underline flex items-center gap-1 btn-profile" data-id="${doc.id}">
            Ver historial completo <i class="fas fa-arrow-right text-xs"></i>
          </button>
        </div>
      `;
      doctorsGrid.appendChild(card);
    });

    const modal = document.getElementById('doctorModal');
    const modalContent = document.getElementById('modalDoctorDetails');
    const closeModal = document.querySelector('.close-modal');

    document.querySelectorAll('.btn-profile').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.dataset.id;
        const doc = doctores.find(d => d.id === id);
        if (doc && modal) {
          modalContent.innerHTML = `
            <h2 class="text-2xl font-bold mb-1 text-[#2A3B4C] font-['Cormorant_Garamond']">${doc.nombre}</h2>
            <p class="text-[#D4AF37] font-medium mb-4">${doc.especialidad}</p>
            <hr class="my-4 border-[#E8D5C4]">
            <div class="space-y-3 text-sm text-[#2A3B4C]">
              <p><strong><i class="fas fa-briefcase w-5 text-[#D4AF37]"></i> Experiencia:</strong> ${doc.experiencia} años</p>
              <p><strong><i class="fas fa-graduation-cap w-5 text-[#D4AF37]"></i> Formación:</strong> ${doc.educacion}</p>
              <p><strong><i class="fas fa-certificate w-5 text-[#D4AF37]"></i> Certificaciones:</strong> ${doc.certificaciones}</p>
              <p><strong><i class="fas fa-calendar-alt w-5 text-[#D4AF37]"></i> Horario:</strong> ${doc.horario}</p>
              <p class="mt-3 italic">"${doc.bio}"</p>
            </div>
          `;
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        }
      });
    });

    if (closeModal) {
      closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      });
      window.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
        }
      });
    }
  }

 
  const servicesListContainer = document.getElementById('servicesListContainer');
  if (servicesListContainer) {
    servicesListContainer.innerHTML = '';
    servicios.forEach((serv, index) => {
      const isEven = index % 2 === 0;
      const card = document.createElement('div');
      card.className = `flex flex-col md:flex-row ${isEven ? '' : 'md:flex-row-reverse'} gap-8 items-center bg-white rounded-3xl shadow-sm overflow-hidden p-6 md:p-8 border border-[#E8D5C4]`;
      card.innerHTML = `
        <div class="md:w-1/2">
          <img src="${serv.imagen}" alt="${serv.nombre}" class="rounded-2xl w-full h-64 object-cover shadow-sm">
        </div>
        <div class="md:w-1/2">
          <h2 class="text-2xl font-bold mb-3 text-[#2A3B4C] font-['Cormorant_Garamond']">${serv.nombre}</h2>
          <p class="text-[#5A6B7C] mb-4">${serv.descripcion}</p>
          <ul class="grid grid-cols-2 gap-2 mb-6">
            ${serv.caracteristicas.map(c => `<li class="flex items-center gap-2 text-sm text-[#2A3B4C]"><i class="fas fa-check-circle text-[#D4AF37] text-xs"></i> ${c}</li>`).join('')}
          </ul>
          <a href="${serv.id === 'cardio' ? 'cardiology.html' : (serv.id === 'pedia' ? 'pediatrics.html' : 'emergency.html')}" class="inline-block bg-[#2A3B4C] hover:bg-[#1D2A35] text-white font-medium px-5 py-2 rounded-full transition">
            Ver detalles <i class="fas fa-arrow-right ml-1 text-xs"></i>
          </a>
        </div>
      `;
      servicesListContainer.appendChild(card);
    });
  }

 
  const clinicalForm = document.getElementById('clinicalForm');
  if (clinicalForm) {
    clinicalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(clinicalForm);
      let html = '<ul class="space-y-2">';
      for (let [key, val] of formData.entries()) {
        if (val.trim() !== '') {
          const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
          html += `<li><span class="font-medium">${label}:</span> ${val}</li>`;
        }
      }
      html += '</ul>';
      document.getElementById('previewContent').innerHTML = html;
      document.getElementById('clinicalPreview').classList.remove('hidden');

      
      const expedienteData = {
        formType: 'expediente',
        nombre: formData.get('nombre'),
        fechaNac: formData.get('fechaNac'),
        genero: formData.get('genero') || '',
        telefono: formData.get('telefono') || '',
        alergias: formData.get('alergias') || '',
        cronicas: formData.get('cronicas') || '',
        medicamentos: formData.get('medicamentos') || ''
      };

      console.log('📤 Enviando expediente a Sheets...', expedienteData);
      fetch('https://script.google.com/macros/s/AKfycbx2JN21hwt0cerinr_pYWLaU_kN6LdZtG61Br0oJ9aSGZK7AkCVdcCfIPwrC9I06wx_/exec', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(expedienteData)
      })
      .then(response => {
        console.log('📨 Respuesta recibida (expediente):', response);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return response.json();
      })
      .then(data => {
        console.log('✅ Expediente guardado en Sheets:', data);
        if (data.result === 'error') console.warn('⚠️ El script reportó un error:', data.message);
      })
      .catch(err => {
        console.error('❌ Error en fetch de expediente:', err);
        alert('No se pudo guardar el expediente en la nube.\nError: ' + err.message);
      });
    });

    document.getElementById('closePreview')?.addEventListener('click', () => {
      document.getElementById('clinicalPreview').classList.add('hidden');
    });
  }

  
  const appointmentForm = document.getElementById('appointmentForm');
  if (appointmentForm) {
    const methodGet = document.getElementById('methodGet');
    const methodPost = document.getElementById('methodPost');
    const methodNote = document.querySelector('.method-note');
    const confirmationBox = document.getElementById('appointmentConfirmation');
    const confirmationDetails = document.getElementById('confirmationDetails');
    const newAppointmentBtn = document.getElementById('newAppointment');

    const fechaInput = document.getElementById('fecha');
    if (fechaInput) {
      const today = new Date().toISOString().split('T')[0];
      fechaInput.setAttribute('min', today);
    }

    methodGet.addEventListener('click', () => {
      appointmentForm.method = 'GET';
      methodGet.classList.add('bg-[#2A3B4C]', 'text-white');
      methodGet.classList.remove('bg-white', 'text-[#2A3B4C]');
      methodPost.classList.add('bg-white', 'text-[#2A3B4C]');
      methodPost.classList.remove('bg-[#2A3B4C]', 'text-white');
      methodNote.innerHTML = '<strong class="text-[#2A3B4C]">Modo GET:</strong> Los datos se enviarán en la URL.';
    });

    methodPost.addEventListener('click', () => {
      appointmentForm.method = 'POST';
      methodPost.classList.add('bg-[#2A3B4C]', 'text-white');
      methodPost.classList.remove('bg-white', 'text-[#2A3B4C]');
      methodGet.classList.add('bg-white', 'text-[#2A3B4C]');
      methodGet.classList.remove('bg-[#2A3B4C]', 'text-white');
      methodNote.innerHTML = '<strong class="text-rose-600">Modo POST:</strong> Los datos se enviarán en el cuerpo de la petición.';
    });

    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      console.log('🔥 Evento submit de cita disparado');
      const submitBtn = appointmentForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerText;
      submitBtn.innerText = 'Procesando...';
      submitBtn.disabled = true;

      setTimeout(() => {
        const formData = new FormData(appointmentForm);
        const method = appointmentForm.method.toUpperCase();
        let html = `<div class="bg-[#F9F6F0] p-4 rounded-xl border border-[#E8D5C4]"><p class="font-medium mb-2">Protocolo: <span class="bg-[#2A3B4C] text-white px-3 py-1 rounded-full text-xs">${method}</span></p><ul class="space-y-1 text-sm">`;
        for (let [key, val] of formData.entries()) {
          if (val.trim()) {
            const label = key.charAt(0).toUpperCase() + key.slice(1);
            html += `<li><span class="font-medium">${label}:</span> ${val}</li>`;
          }
        }
        html += `</ul><p class="text-xs text-[#5A6B7C] mt-4 italic">Simulación de registro exitoso.</p></div>`;
        confirmationDetails.innerHTML = html;
        appointmentForm.classList.add('hidden');
        confirmationBox.classList.remove('hidden');
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;

        const citaData = {
          formType: 'cita',
          paciente: formData.get('paciente'),
          email: formData.get('email'),
          telefono: formData.get('telefono') || '',
          fecha: formData.get('fecha'),
          hora: formData.get('hora'),
          especialidad: formData.get('especialidad'),
          doctor: formData.get('doctor') || 'No especificado',
          comentarios: formData.get('comentarios') || '',
          metodo: method
        };

        console.log('📤 Enviando cita a Sheets...', citaData);
        fetch('https://script.google.com/macros/s/AKfycbx2JN21hwt0cerinr_pYWLaU_kN6LdZtG61Br0oJ9aSGZK7AkCVdcCfIPwrC9I06wx_/exec', {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(citaData)
        })
        .then(response => {
          console.log('📨 Respuesta recibida (cita):', response);
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          return response.json();
        })
        .then(data => {
          console.log('✅ Cita guardada en Sheets:', data);
          if (data.result === 'error') console.warn('⚠️ El script reportó un error:', data.message);
        })
        .catch(err => {
          console.error('❌ Error en fetch de cita:', err);
          alert('No se pudo guardar la cita en la nube.\nError: ' + err.message);
        });

      }, 800);
    });

    newAppointmentBtn.addEventListener('click', () => {
      appointmentForm.reset();
      appointmentForm.classList.remove('hidden');
      confirmationBox.classList.add('hidden');
    });
  }

  window.hospitalData = { servicios, doctores };
  console.log('✅ main.js cargado completamente');
});