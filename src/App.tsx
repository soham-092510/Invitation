import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { invitationData } from './config/invitationData';
import { OpeningScreen } from './components/OpeningScreen';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { ScratchReveal } from './components/ScratchReveal';
import { Countdown } from './components/Countdown';
import { ProgramTimeline } from './components/ProgramTimeline';
import { VenueSection } from './components/VenueSection';
import { GiftsSection } from './components/GiftsSection';
import { RSVPSection } from './components/RSVPSection';
import { ClosingSection } from './components/ClosingSection';
import { PalaceFloralWorld } from './components/PalaceFloralWorld';
import {
  ParticleCanvas,
  type ParticleCanvasHandle,
} from './components/ParticleCanvas';
import { AmbientMusicPlayer } from './components/AmbientMusicPlayer';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { SectionFlowConnector } from './components/RoyalOrnaments';

const MUTE_PREF_KEY = 'ramshev_music_muted_v1';

export const App: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isEnteringGarden, setIsEnteringGarden] = useState(false);
  const particleRef = useRef<ParticleCanvasHandle | null>(null);

  const themeVars = {
    '--pure-white': invitationData.theme.pureWhite,
    '--soft-ivory': invitationData.theme.softIvory,
    '--warm-gold-light': invitationData.theme.warmGoldLight,
    '--champagne-gold': invitationData.theme.champagneGold,
    '--antique-gold': invitationData.theme.antiqueGold,
    '--metallic-gold': invitationData.theme.metallicGold,
    '--ink-primary': invitationData.theme.inkPrimary,
    '--ink-secondary': invitationData.theme.inkSecondary,
    '--ink-muted': invitationData.theme.inkMuted,
  } as React.CSSProperties;

  const handleOpenInvitation = () => {
    setIsOpened(true);
    let wasMuted = false;
    try {
      wasMuted = sessionStorage.getItem(MUTE_PREF_KEY) === 'true';
    } catch {
      wasMuted = false;
    }
    if (invitationData.music.enabled && !wasMuted) {
      setIsMusicPlaying(true);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.setTimeout(() => {
      particleRef.current?.triggerOpeningOrbsBurst();
    }, 260);
  };

  const handleToggleMusic = () => {
    setIsMusicPlaying((prev) => {
      const next = !prev;
      try {
        sessionStorage.setItem(MUTE_PREF_KEY, String(!next));
      } catch {
        // Ignore sessionStorage errors
      }
      return next;
    });
  };

  const handleExploreClick = () => {
    particleRef.current?.triggerEntranceBurst();
    setIsEnteringGarden(true);

    const target = document.getElementById('opening-invitation');
    if (target) {
      const prefersReduced = window.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReduced) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        setIsEnteringGarden(false);
        return;
      }

      const targetTop =
        target.getBoundingClientRect().top + window.scrollY - 24;
      const scrollProxy = { y: window.scrollY };

      gsap.to(scrollProxy, {
        y: targetTop,
        duration: 1.35,
        ease: 'power3.inOut',
        onUpdate: () => window.scrollTo(0, scrollProxy.y),
        onComplete: () => setIsEnteringGarden(false),
      });
    } else {
      window.setTimeout(() => setIsEnteringGarden(false), 900);
    }
  };

  const handleReplayOpening = () => {
    setIsOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="invitation-shell" style={themeVars}>
      <div className="sunlit-shadow-overlay" aria-hidden="true" />
      <ParticleCanvas ref={particleRef} active={isOpened} />

      <OpeningScreen
        residenceMarathi={invitationData.opening.residenceMarathi}
        title={invitationData.opening.title}
        subtitle={invitationData.opening.subtitle}
        tapPrompt={invitationData.opening.tapPrompt}
        loadingLabel={invitationData.opening.loadingLabel}
        isOpen={isOpened}
        onOpen={handleOpenInvitation}
      />

      <main
        className={`invitation-main ${
          isOpened ? 'invitation-main--revealed' : 'invitation-main--locked'
        } ${isEnteringGarden ? 'invitation-main--palace-entering' : ''}`}
        aria-hidden={!isOpened}
      >
        <div className="continuous-gold-frame">
          <PalaceFloralWorld active={isOpened} />

          <HeroSection
            eyebrow={invitationData.hero.eyebrow}
            leadText={invitationData.hero.leadText}
            residenceMarathi={invitationData.hero.residenceMarathi}
            familyLine={invitationData.hero.familyLine}
            blessingText={invitationData.hero.blessingText}
            scrollHint={invitationData.hero.scrollHint}
            onExploreClick={handleExploreClick}
          />

          <SectionFlowConnector />

          <InvitationSection
            heading={invitationData.openingInvitation.heading}
            message={invitationData.openingInvitation.message}
          />

          <SectionFlowConnector />

          <ScratchReveal
            heading={invitationData.scratchReveal.heading}
            instruction={invitationData.scratchReveal.instruction}
            foilTitle={invitationData.scratchReveal.foilTitle}
            foilSubtitle={invitationData.scratchReveal.foilSubtitle}
            revealedBadge={invitationData.scratchReveal.revealedBadge}
            saveTheDateLabel={invitationData.scratchReveal.saveTheDateLabel}
            formattedDate={invitationData.scratchReveal.formattedDate}
            formattedDay={invitationData.scratchReveal.formattedDay}
            formattedTime={invitationData.scratchReveal.formattedTime}
            residence={`${invitationData.hero.residenceMarathi} — ${invitationData.familyAttribution}`}
            venueAddress={invitationData.venue.mapsUrl || invitationData.venue.address}
            eventDate={invitationData.countdown.eventDate}
            eventTime={invitationData.countdown.eventTime}
            timezone={invitationData.countdown.timezone}
          />

          <SectionFlowConnector />

          <Countdown
            heading={invitationData.countdown.heading}
            timezone={invitationData.countdown.timezone}
            targets={invitationData.countdown.targets}
            startedTitle={invitationData.countdown.startedTitle}
            startedMessage={invitationData.countdown.startedMessage}
          />

          <SectionFlowConnector />

          <ProgramTimeline
            heading={invitationData.timeline.heading}
            dateHeading={invitationData.timeline.dateHeading}
            events={invitationData.timeline.events}
          />

          <SectionFlowConnector />

          <VenueSection
            heading={invitationData.venue.heading}
            name={invitationData.venue.name}
            address={invitationData.venue.address}
            mapsUrl={invitationData.venue.mapsUrl}
            directionsLabel={invitationData.venue.directionsLabel}
            copyAddressLabel={invitationData.venue.copyAddressLabel}
            copiedLabel={invitationData.venue.copiedLabel}
          />

          <SectionFlowConnector />

          <GiftsSection
            heading={invitationData.gifts.heading}
            message={invitationData.gifts.message}
          />

          <PhotoGallerySection photos={invitationData.photos} />

          <SectionFlowConnector />

          <RSVPSection
            heading={invitationData.rsvp.heading}
            subtitle={invitationData.rsvp.subtitle}
            hostPhoneDisplay={invitationData.rsvp.hostPhoneDisplay}
            hostWhatsappDigits={invitationData.rsvp.hostWhatsappDigits}
            nameLabel={invitationData.rsvp.nameLabel}
            namePlaceholder={invitationData.rsvp.namePlaceholder}
            phoneLabel={invitationData.rsvp.phoneLabel}
            phonePlaceholder={invitationData.rsvp.phonePlaceholder}
            attendanceLabel={invitationData.rsvp.attendanceLabel}
            yesOption={invitationData.rsvp.yesOption}
            noOption={invitationData.rsvp.noOption}
            messageLabel={invitationData.rsvp.messageLabel}
            messagePlaceholder={invitationData.rsvp.messagePlaceholder}
            submitLabel={invitationData.rsvp.submitLabel}
            submittingLabel={invitationData.rsvp.submittingLabel}
            successTitle={invitationData.rsvp.successTitle}
            whatsappCtaLabel={invitationData.rsvp.whatsappCtaLabel}
            demoNote={invitationData.rsvp.demoNote}
          />

          <ClosingSection
            residenceMarathi={invitationData.closing.residenceMarathi}
            familyLine={invitationData.closing.familyLine}
            message={invitationData.closing.message}
            replayLabel={invitationData.closing.replayLabel}
            footerCreditPrefix={invitationData.closing.footerCreditPrefix}
            footerAuthorName={invitationData.closing.footerAuthorName}
            footerSubtext={invitationData.closing.footerSubtext}
            onReplayOpening={handleReplayOpening}
          />
        </div>
      </main>

      {isOpened && (
        <AmbientMusicPlayer
          enabled={invitationData.music.enabled}
          audioSrc={invitationData.music.audioSrc}
          trackTitle={invitationData.music.trackTitle}
          isPlaying={isMusicPlaying}
          onToggle={handleToggleMusic}
        />
      )}

      {/* Persistent bottom-right cursive signature visible at all times */}
      <div
        className={`host-signature-watermark ${
          !isOpened ? 'host-signature-watermark--cover' : ''
        }`}
        aria-label={`Invitation host signature: ${invitationData.hostSignature}`}
      >
        {invitationData.hostSignature}
      </div>
    </div>
  );
};

export default App;
