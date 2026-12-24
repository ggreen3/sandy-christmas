import { relationship, letter, poems, storeInfo, avatarDialogue } from './data/content'
import { STAGES } from './hooks/useExperienceState'

function MemoryCard({ memory, onClose }) {
  if (!memory) return null;
  const isLetter = memory.id === 'letter';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="memory-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
        {isLetter ? (
          <LetterContent />
        ) : (
          <>
            {memory.image && <img className="memory-photo" src={memory.image} alt={memory.title} />}
            <div className="eyebrow">A little piece of us</div>
            <h2>{memory.title}</h2>
            {memory.subtitle && <p className="subtitle">{memory.subtitle}</p>}
            {memory.message && <p className="message">{memory.message}</p>}
          </>
        )}
      </div>
    </div>
  );
}

function LetterContent() {
  return (
    <div className="letter-content">
      <div className="eyebrow">{letter.heading}</div>
      <h2>{letter.salutation}</h2>
      {letter.body.map((para, i) => <p key={i}>{para}</p>)}
      {poems.length > 0 && (
        <div className="poems">
          <div className="eyebrow">Poems for you</div>
          {poems.map((poem) => (
            <div key={poem.id} className="poem">
              {poem.title && <h3>{poem.title}</h3>}
              {poem.lines && poem.lines.map((line, i) => <p key={i}>{line || '\u00a0'}</p>)}
            </div>
          ))}
        </div>
      )}
      <p className="closing">{letter.closing}</p>
      <p className="signature">{letter.signature}</p>
    </div>
  );
}

function ShopCard({ onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="memory-card shop-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
        <div className="eyebrow">The Little Christmas Shop</div>
        <h2>{storeInfo.name}</h2>
        <p className="subtitle">{storeInfo.description}</p>
        <ul className="instructions">
          {storeInfo.instructions.map((step, i) => <li key={i}>{step}</li>)}
        </ul>
        <a className="primary-link" href={storeInfo.url} target="_blank" rel="noopener noreferrer">
          Enter {storeInfo.name}
        </a>
        <button className="secondary-btn" onClick={onClose}>Back to our little world</button>
      </div>
    </div>
  );
}

function AvatarCard({ onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="memory-card avatar-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">?</button>
        <div className="eyebrow">{relationship.recipient}</div>
        <h2>Hi, baby.</h2>
        {avatarDialogue.map((line, i) => <p key={i} className="message">{line}</p>)}
        <button className="secondary-btn" onClick={onClose}>Keep exploring</button>
      </div>
    </div>
  );
}

function MomentsCard({ onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="memory-card moments-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">?</button>
        <div className="eyebrow">Little moments, forever</div>
        <h2>Our Moments</h2>
        <p className="subtitle">Three little scenes from us ? drag to look around.</p>
        <iframe
          src="/three-moments-3d.html"
          title="Three moments in 3D"
          className="moments-iframe"
          loading="lazy"
        />
      </div>
    </div>
  );
}


export default function Overlay({ state, onStart }) {
  const { stage, setStage, selectedMemory, discovered, closeOverlay, muted, setMuted } = state;

  if (stage === STAGES.INTRO) {
    return (
      <div className="intro-screen">
        <img className="merry-title" draggable={false} src="/merry_xmas.svg" alt="Merry Christmas" />
        <div className="intro-message">
          <p className="eyebrow">For {relationship.recipient}, from {relationship.sender}</p>
          <h1>{relationship.title}</h1>
          <p>{relationship.introSub}</p>
          <button className="button--explore" onClick={onStart}>
            OPEN YOUR GIFT
          </button>
        </div>
        <div className="footer">
          <p className="credit">A little world, made with love for {relationship.recipient}.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div key={stage} className="stage-transition" />
      {stage === STAGES.ENTERING && <div className="snow-burst" />}
      <header className="small-header">
        <span>{relationship.title}</span>
        <span className="counter">{discovered.length} / 6 memories found</span>
      </header>
      <footer className="footer controls-footer">
        <button onClick={() => setStage(STAGES.LETTER)}>Read your letter</button>
        <button onClick={() => setStage(STAGES.GALLERY)}>Art Gallery</button>
        <button onClick={() => setStage(STAGES.MOMENTS)}>Our Moments</button>
        <button onClick={() => setStage(STAGES.VILLAGE)}>Back to Village</button>
        <button onClick={() => setMuted(!muted)}>{muted ? 'Sound off' : 'Sound on'}</button>
      </footer>
      {stage === STAGES.MEMORY && <MemoryCard memory={selectedMemory} onClose={closeOverlay} />}
      {stage === STAGES.LETTER && <MemoryCard memory={{ id: 'letter' }} onClose={closeOverlay} />}
      {stage === STAGES.SHOP && <ShopCard onClose={closeOverlay} />}
      {stage === STAGES.AVATAR && <AvatarCard onClose={closeOverlay} />}
      {stage === STAGES.MOMENTS && <MomentsCard onClose={closeOverlay} />}
      {stage === STAGES.FINALE && (
        <div className="modal-backdrop">
          <div className="memory-card finale-card">
            <div className="eyebrow">Merry Christmas</div>
            <h2>{relationship.christmasMessage}</h2>
            {relationship.finaleLines.map((line, i) => <p key={i}>{line}</p>)}
            <button className="secondary-btn" onClick={closeOverlay}>Stay in our little world</button>
          </div>
        </div>
      )}
    </>
  );
}
