import React, { useState, useEffect } from 'react';
import { Heart, Music, Volume2, VolumeX, ChevronLeft, ChevronRight, Sparkles, RotateCcw, Download } from 'lucide-react';
import './GreetingCard.css';
import RosePetals from './RosePetals';
import PhotoGallery from './PhotoGallery';
import FloatingHearts from './FloatingHearts';

const GreetingCard = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showPetals, setShowPetals] = useState(false);
  const [audioElement, setAudioElement] = useState(null);
  const [showHearts, setShowHearts] = useState(false);

  useEffect(() => {
    // Create audio element for background music
    const audio = new Audio();
    // Using a data URL for a simple romantic tone
    // You can replace this with your own audio file path
    audio.loop = true;
    audio.volume = 0.3;
    setAudioElement(audio);

    return () => {
      if (audio) {
        audio.pause();
        audio.src = '';
      }
    };
  }, []);

  const handleOpenCard = () => {
    setIsOpened(true);
    setShowPetals(true);
    setShowHearts(true);
    
    setTimeout(() => {
      setShowContent(true);
    }, 2000);

    // Auto-play music on card open (with user gesture)
    if (audioElement) {
      audioElement.play().catch(err => {
        console.log('Audio autoplay prevented:', err);
      });
      setIsMusicPlaying(true);
    }

    setTimeout(() => {
      setShowPetals(false);
    }, 5000);
  };

  const handleRestart = () => {
    // Stop music
    if (audioElement) {
      audioElement.pause();
      audioElement.currentTime = 0;
      setIsMusicPlaying(false);
    }

    // Reset all states
    setShowContent(false);
    setShowHearts(false);
    
    setTimeout(() => {
      setIsOpened(false);
      setCurrentPage(0);
    }, 300);
  };

  const toggleMusic = () => {
    if (audioElement) {
      if (isMusicPlaying) {
        audioElement.pause();
      } else {
        audioElement.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const nextPage = () => {
    if (currentPage < 3) {
      setCurrentPage(currentPage + 1);
      // Show hearts on page change
      setShowHearts(true);
      setTimeout(() => setShowHearts(false), 2000);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      setShowHearts(true);
      setTimeout(() => setShowHearts(false), 2000);
    }
  };

  const pages = [
    {
      title: "The Beginning",
      content: "From the moment our paths crossed, my world transformed into something magical. Every laugh we share, every moment we spend together, adds another beautiful chapter to our story. You are the poetry my heart always wanted to write."
    },
    {
      title: "What You Mean to Me",
      content: "You are my sunrise after the darkest nights, my peace in the chaos, and my home wherever we are. Your smile lights up my world in ways words can never fully capture. With you, I've discovered what it truly means to love and be loved."
    },
    {
      title: "Our Memories",
      content: "Every photograph, every shared glance, every whispered secret – they're all treasures I hold dear in my heart. These moments we've collected together are more precious than any jewel, more beautiful than any sunset.",
      showGallery: true
    },
    {
      title: "Forever & Always",
      content: "As we continue this journey together, I promise to cherish every moment, to hold your hand through every season, and to love you more with each passing day. You are my today and all of my tomorrows.",
      signature: true
    }
  ];

  return (
    <div className="greeting-card-container">
      {showPetals && <RosePetals />}
      {showHearts && <FloatingHearts />}
      
      {!isOpened ? (
        <div className="envelope-wrapper">
          <div className="envelope-glow"></div>
          <div className="envelope">
            <div className="envelope-front">
              <div className="envelope-decoration top-left"></div>
              <div className="envelope-decoration top-right"></div>
              <div className="envelope-decoration bottom-left"></div>
              <div className="envelope-decoration bottom-right"></div>
              
              <div className="envelope-seal">
                <Heart className="seal-icon" fill="#c9184a" strokeWidth={0} />
              </div>
              <div className="envelope-text">
                <h2>To My Love</h2>
                <p>Himanshi</p>
                <div className="envelope-subtitle">A Special Message Just For You</div>
              </div>
            </div>
            <button className="open-button" onClick={handleOpenCard}>
              <Sparkles size={20} />
              Click to Open
              <Sparkles size={20} />
            </button>
          </div>
        </div>
      ) : (
        <div className={`card-opened ${showContent ? 'show-content' : ''}`}>
          {/* Controls */}
          <div className="card-controls">
            <button className="control-button music-control" onClick={toggleMusic} title="Toggle Music">
              {isMusicPlaying ? <Volume2 size={22} /> : <VolumeX size={22} />}
            </button>
            <button className="control-button restart-button" onClick={handleRestart} title="Restart Card">
              <RotateCcw size={22} />
            </button>
          </div>

          {/* Card Content */}
          <div className="card-inner">
            <div className="card-header">
              <div className="sparkle-decoration left"></div>
              <h1 className="card-title">To My Dearest Himanshi</h1>
              <div className="sparkle-decoration right"></div>
              <div className="heart-divider">
                <Heart size={24} fill="#ff4d6d" stroke="#ff4d6d" />
              </div>
            </div>

            <div className="card-pages">
              <div className="page-content" key={currentPage}>
                <h2 className="page-title">{pages[currentPage].title}</h2>
                <p className="page-text">{pages[currentPage].content}</p>
                
                {pages[currentPage].showGallery && (
                  <PhotoGallery />
                )}

                {pages[currentPage].signature && (
                  <div className="signature-section">
                    <p className="signature">With all my love,</p>
                    <p className="signature-name">Forever Yours</p>
                    <div className="date">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                    <div className="signature-hearts">
                      <Heart size={16} fill="#ff4d6d" stroke="#ff4d6d" />
                      <Heart size={20} fill="#ff4d6d" stroke="#ff4d6d" />
                      <Heart size={16} fill="#ff4d6d" stroke="#ff4d6d" />
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="page-navigation">
                <button 
                  className="nav-button" 
                  onClick={prevPage} 
                  disabled={currentPage === 0}
                  style={{ opacity: currentPage === 0 ? 0.3 : 1 }}
                >
                  <ChevronLeft size={24} />
                </button>
                <div className="page-indicator">
                  {pages.map((_, index) => (
                    <span 
                      key={index} 
                      className={`dot ${currentPage === index ? 'active' : ''}`}
                      onClick={() => {
                        setCurrentPage(index);
                        setShowHearts(true);
                        setTimeout(() => setShowHearts(false), 2000);
                      }}
                    />
                  ))}
                </div>
                <button 
                  className="nav-button" 
                  onClick={nextPage} 
                  disabled={currentPage === pages.length - 1}
                  style={{ opacity: currentPage === pages.length - 1 ? 0.3 : 1 }}
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GreetingCard;
