import React, { useState, useEffect } from 'react';
import { Heart, Music, Volume2, VolumeX, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import './GreetingCard.css';
import RosePetals from './RosePetals';
import PhotoGallery from './PhotoGallery';

const GreetingCard = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showPetals, setShowPetals] = useState(false);
  const [audioElement, setAudioElement] = useState(null);

  useEffect(() => {
    // Create audio element for background music
    // Using a romantic piano piece (placeholder - you can replace with actual file)
    const audio = new Audio();
    // Note: You would add actual audio file here
    // audio.src = '/path-to-romantic-music.mp3';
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
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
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
      
      {!isOpened ? (
        <div className="envelope-wrapper">
          <div className="envelope">
            <div className="envelope-front">
              <div className="envelope-seal">
                <Heart className="seal-icon" fill="#c9184a" strokeWidth={0} />
              </div>
              <div className="envelope-text">
                <h2>To My Love</h2>
                <p>Himanshi</p>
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
          {/* Music Control */}
          <button className="music-control" onClick={toggleMusic}>
            {isMusicPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
          </button>

          {/* Card Content */}
          <div className="card-inner">
            <div className="card-header">
              <h1 className="card-title">To My Dearest Himanshi</h1>
              <div className="heart-divider">
                <Heart size={24} fill="#ff4d6d" stroke="#ff4d6d" />
              </div>
            </div>

            <div className="card-pages">
              <div className="page-content">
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
                      onClick={() => setCurrentPage(index)}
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
