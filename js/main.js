/**
 * Capital Connect — Landing Page Interactions
 * Lightweight, dependency-free script for configurable CTAs and
 * accessible participant selection in the ecosystem diagram.
 */
(() => {
  'use strict';

  /* Configurable CTA destinations */
  const CTA_CONFIG = {
    primaryHref:
      'mailto:capitalconnect.ge@gmail.com?subject=Capital%20Connect%20%E2%80%94%20Join%20Our%20Journey',
    secondaryHref:
      'mailto:capitalconnect.ge@gmail.com?subject=Capital%20Connect%20%E2%80%94%20Express%20Your%20Interest',
  };

  const primaryCta = document.getElementById('primaryCta');
  const secondaryCta = document.getElementById('secondaryCta');

  if (primaryCta && CTA_CONFIG.primaryHref) {
    primaryCta.setAttribute('href', CTA_CONFIG.primaryHref);
  }
  if (secondaryCta && CTA_CONFIG.secondaryHref) {
    secondaryCta.setAttribute('href', CTA_CONFIG.secondaryHref);
  }

  /* Ecosystem Diagram Participant Selection */
  const ecosystemSvg = document.getElementById('ecosystemSvg');
  const instructionEl = document.getElementById('diagramInstruction');

  if (!ecosystemSvg || !instructionEl) return;

  const DEFAULT_INSTRUCTION =
    'Select any participant in the network to see how Capital Connect brings them together.';

  const PARTICIPANT_NOTES = {
    banks: 'Banks: Connect with finance-ready businesses and structured credit opportunities.',
    businesses: 'Businesses: Discover aligned capital options and prepare for financing.',
    entrepreneurs: 'Entrepreneurs: Bridge early-stage ventures to investors, grants, and advisory support.',
    support: 'Business Support: Help businesses assess and strengthen financing readiness.',
    grants: 'Grant Providers: Match targeted development programs with eligible businesses.',
    ifis: 'IFIs & DFIs: Channel institutional capital and blended finance across the ecosystem.',
    investors: 'Investors: Discover vetted growth opportunities and ecosystem co-investment.',
  };

  const nodes = Array.from(ecosystemSvg.querySelectorAll('.participant-node'));
  const lines = Array.from(ecosystemSvg.querySelectorAll('.connection-line'));
  let selectedKey = null;

  const updateSelection = (key) => {
    selectedKey = selectedKey === key ? null : key;

    ecosystemSvg.classList.toggle('has-selection', Boolean(selectedKey));

    nodes.forEach((node) => {
      const isMatch = node.dataset.participant === selectedKey;
      node.classList.toggle('is-selected', isMatch);
      node.setAttribute('aria-pressed', String(isMatch));
    });

    lines.forEach((line) => {
      line.classList.toggle('is-selected', line.dataset.participant === selectedKey);
    });

    instructionEl.textContent =
      (selectedKey && PARTICIPANT_NOTES[selectedKey]) || DEFAULT_INSTRUCTION;
  };

  nodes.forEach((node) => {
    const key = node.dataset.participant;
    if (!key) return;

    node.addEventListener('click', (event) => {
      event.stopPropagation();
      updateSelection(key);
    });

    node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        updateSelection(key);
      } else if (event.key === 'Escape' && selectedKey) {
        event.preventDefault();
        updateSelection(null);
      }
    });
  });

  ecosystemSvg.addEventListener('click', () => {
    if (selectedKey) {
      updateSelection(null);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && selectedKey) {
      updateSelection(null);
    }
  });
})();
