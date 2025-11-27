// src/components/emissions/InteractiveCalendar.tsx

import React, { useState, useRef, Fragment, useEffect } from 'react';
import { Transition } from '@headlessui/react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { EventApi, EventHoveringArg } from '@fullcalendar/core';
import { Titre } from '@/lib/supabaseTypes';
import Link from 'next/link';

interface InteractiveCalendarProps {
  emissions: Titre[];
  onSelect: (titre: Titre) => void;
}

const InteractiveCalendar = ({ emissions, onSelect }: InteractiveCalendarProps) => {
  const [hoveredEvent, setHoveredEvent] = useState<{ event: EventApi; el: HTMLElement } | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const calendarContainerRef = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<NodeJS.Timeout | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const calendarEvents = emissions.map(emission => ({
    id: emission.isin,
    title: `${emission.code || 'N/A'} - ${emission.name || 'N/A'}`,
    date: emission.auction_date || undefined,
    extendedProps: { ...emission },
    backgroundColor: emission.type === 'BTA' ? '#eab308' : '#22c55e',
    borderColor: emission.type === 'BTA' ? '#ca8a04' : '#16a34a',
    textColor: '#FFFFFF',
  }));

  // Fonction pour calculer la position de la tooltip
  // const calculateTooltipPosition = (eventEl: HTMLElement) => {
  //   if (!calendarContainerRef.current) return { top: 0, left: 0 };
    
  //   const containerRect = calendarContainerRef.current.getBoundingClientRect();
  //   const eventRect = eventEl.getBoundingClientRect();
    
  //   // Positionner la carte à droite de l'événement avec un petit espace
  //   const left = eventRect.right - containerRect.left + 10;
    
  //   // Centrer verticalement la carte par rapport à l'événement
  //   const top = eventRect.top - containerRect.top + (eventRect.height / 2);
    
  //   return { top, left };
  // };

  const calculateTooltipPosition = (eventEl: HTMLElement) => {
  if (!calendarContainerRef.current) return { top: 0, left: 0 };
  
  const containerRect = calendarContainerRef.current.getBoundingClientRect();
  const eventRect = eventEl.getBoundingClientRect();
  
  const left = eventRect.right - containerRect.left + 10;
  
  // AJUSTEMENT FINAL: Expérimentez avec cette valeur
  const fineTuneOffset = -170; // Commencez par 0 et ajustez au besoin
  const top = eventRect.top - containerRect.top + (eventRect.height / 2) + fineTuneOffset;
  
  return { top, left };
};

  const handleMouseEnter = (info: EventHoveringArg) => {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
    
    // Calculer et mettre à jour la position de la tooltip
    const position = calculateTooltipPosition(info.el);
    setTooltipPosition(position);
    
    // Ajouter un effet visuel sur l'événement survolé
    info.el.classList.add('event-hovered');
    
    setHoveredEvent({ event: info.event, el: info.el });
  };

  const handleMouseLeave = (info: EventHoveringArg) => {
    // Retirer l'effet visuel
    info.el.classList.remove('event-hovered');
    
    leaveTimer.current = setTimeout(() => {
      setHoveredEvent(null);
    }, 150);
  };

  // Mettre à jour la position quand la fenêtre est redimensionnée
  useEffect(() => {
    const handleResize = () => {
      if (hoveredEvent) {
        const position = calculateTooltipPosition(hoveredEvent.el);
        setTooltipPosition(position);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [hoveredEvent]);

  return (
    <div ref={calendarContainerRef} className="relative bg-white p-6 rounded-lg shadow-lg border border-gray-200 calendar-container">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Calendrier des Émissions</h2>
        <p className="text-gray-600">
          Survolez les émissions avec le curseur pour voir les détails.
        </p>
      </div>

      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        locale="fr"
        firstDay={1}
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,dayGridWeek'
        }}
        buttonText={{ today: "Aujourd'hui", month: "Mois", week: "Semaine" }}
        events={calendarEvents}
        eventMouseEnter={handleMouseEnter}
        eventMouseLeave={handleMouseLeave}
        height="auto"
        // Amélioration de l'affichage des événements
        eventContent={(eventInfo) => (
          <div className="event-content">
            <div className="event-title">
              {eventInfo.event.title}
            </div>
          </div>
        )}
        // Assurer que les événements ont une hauteur suffisante
        eventMinHeight={30}

        // --- CORRECTION : On ajoute le callback de clic ---
                eventClick={(clickInfo) => {
                    // On récupère les données complètes depuis extendedProps
                    const selectedTitre = clickInfo.event.extendedProps as Titre;
                    onSelect(selectedTitre); // On appelle la fonction passée en prop
                }}
      />

      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center text-gray-800">
          <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
          <span>BTA - Bons du Trésor</span>
        </div>
        <div className="flex items-center text-gray-800">
          <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
          <span>OTA - Obligations du Trésor</span>
        </div>
      </div>

      {/* Animation depuis la droite */}
      <Transition
        as={Fragment}
        show={hoveredEvent !== null}
        enter="transition-all duration-300 ease-out"
        enterFrom="opacity-0 scale-95 translate-x-4"
        enterTo="opacity-100 scale-100 translate-x-0"
        leave="transition-all duration-200 ease-in"
        leaveFrom="opacity-100 scale-100 translate-x-0"
        leaveTo="opacity-0 scale-95 translate-x-4"
        beforeEnter={() => {
          // Préparation pour l'animation
          if (tooltipRef.current) {
            tooltipRef.current.style.transform = 'translateX(16px) scale(0.95)';
          }
        }}
      >
        <div 
          ref={tooltipRef}
          className="event-tooltip"
          style={{
            position: 'absolute',
            transform: 'translateY(-50%)',
            top: `${tooltipPosition.top}px`,
            left: `${tooltipPosition.left}px`,
            zIndex: 50,
          }}
          onMouseEnter={() => {
            if (leaveTimer.current) {
              clearTimeout(leaveTimer.current);
              leaveTimer.current = null;
            }
          }}
          onMouseLeave={() => {
            if (hoveredEvent) {
              handleMouseLeave({ event: hoveredEvent.event, el: hoveredEvent.el } as EventHoveringArg);
            }
          }}
        >
          {/* Flèche pointant vers l'événement */}
          <div className="tooltip-arrow"></div>
          
          {/* Contenu de la carte */}
          <div className="tooltip-content">
            <h3 className="tooltip-title">
              {hoveredEvent?.event.extendedProps.name || 'N/A'}
            </h3>
            
            <div className="tooltip-details">
              <div className="detail-row">
                <span className="detail-label">Type:</span>
                <span className={`detail-badge ${hoveredEvent?.event.extendedProps.type === 'BTA' ? 'badge-bta' : 'badge-ota'}`}>
                  {hoveredEvent?.event.extendedProps.type || 'N/A'}
                </span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Code ISIN:</span>
                <span className="detail-value isin">{hoveredEvent?.event.extendedProps.isin}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Montant offert:</span>
                <span className="detail-value">
                  {hoveredEvent?.event.extendedProps.amount_offered 
                    ? `${hoveredEvent.event.extendedProps.amount_offered.toLocaleString('fr-FR')} Millions FCFA`
                    : 'N/A'}
                </span>
              </div>
              
              {hoveredEvent?.event.extendedProps.coupon_rate && (
                <div className="detail-row">
                  <span className="detail-label">Taux:</span>
                  <span className="detail-value">{hoveredEvent.event.extendedProps.coupon_rate}%</span>
                </div>
              )}
              
              <div className="date-section">
                <span className="detail-label block mb-1">Date d&apos;adjudication:</span>
                <span className="detail-value">
                  {new Date(hoveredEvent?.event.extendedProps.auction_date || '').toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
            </div>
            
            <Link 
              href={`/titres-publics/${hoveredEvent?.event.id}`} 
              className="tooltip-button"
            >
              Voir les détails complets
            </Link>
          </div>
        </div>
      </Transition>
    </div>
  );
};

export default InteractiveCalendar;