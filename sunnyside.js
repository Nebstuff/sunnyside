import React, { useState } from 'react';
import { Home, User, Camera, BookOpen, QrCode, ArrowLeft, Heart, MessageCircle, Plus, Check, X } from 'lucide-react';

// Sample data
const communityPosts = [
  { id: 1, user: "Margaret Chen", image: "🌸", caption: "Beautiful cherry blossoms by the west garden!", likes: 12, category: "flower", time: "2 hours ago" },
  { id: 2, user: "Robert Klein", image: "🦆", caption: "Family of ducks at the pond this morning", likes: 18, category: "bird", time: "5 hours ago" },
  { id: 3, user: "Linda Torres", image: "🌿", caption: "New ferns growing near the walking trail", likes: 8, category: "plant", time: "1 day ago" },
  { id: 4, user: "Gene Greenfield", image: "🐿️", caption: "Spotted this friendly squirrel by the oak tree", likes: 15, category: "animal", time: "2 days ago" }
];

const journalEntries = [
  { id: 1, date: "Nov 15, 2025", preview: "Morning walk - saw cardinals...", photo: "🐦", shared: true, fullText: "Saw a pair of beautiful cardinals this morning near the oak tree. Their red feathers were so bright against the morning frost." },
  { id: 2, date: "Nov 12, 2025", preview: "Beautiful sunset over the pond...", photo: "🌅", shared: false, fullText: "The most stunning sunset tonight. The sky was painted with oranges and pinks reflecting on the pond." },
  { id: 3, date: "Nov 8, 2025", preview: "First frost of the season...", photo: "❄️", shared: true, fullText: "First frost this morning! Everything was covered in a delicate layer of ice crystals." }
];

export default function SunnysideJournal() {
  const [screen, setScreen] = useState('home');
  const [uploadStep, setUploadStep] = useState(1);
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [uploadData, setUploadData] = useState({ photo: null, caption: '', category: '' });

  // Home Screen
  const HomeScreen = () => (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FEFAE0' }}>
      {/* Hero Header */}
      <div className="px-6 pt-12 pb-8 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #606C38 0%, #283618 100%)' }}>
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: '#DDA15E', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10" style={{ background: '#BC6C25', transform: 'translate(-30%, 30%)' }} />
        <div className="relative z-10">
          <h1 className="text-5xl font-bold text-white mb-2">Sunnyside</h1>
          <p className="text-2xl" style={{ color: '#DDA15E' }}>Nature Journal</p>
          <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <p className="text-xl text-white">Welcome back, Gene!</p>
          </div>
        </div>
      </div>
      
      {/* Main Navigation */}
      <div className="flex-1 px-6 py-8 space-y-4">
        <div className="mb-2">
          <h2 className="text-lg font-semibold uppercase tracking-wide mb-4" style={{ color: '#606C38' }}>Explore</h2>
        </div>
        
        <NavCard 
          icon={<BookOpen size={28} />} 
          title="Community Board" 
          subtitle="See what others found"
          onClick={() => setScreen('community')} 
        />
        <NavCard 
          icon={<BookOpen size={28} />} 
          title="My Journal" 
          subtitle="Your nature entries"
          onClick={() => setScreen('journal')} 
        />
        <NavCard 
          icon={<QrCode size={28} />} 
          title="Scan Plant Tag" 
          subtitle="Learn about plants"
          onClick={() => setScreen('scan')} 
        />
        <NavCard 
          icon={<User size={28} />} 
          title="Profile" 
          subtitle="Settings & activity"
          onClick={() => setScreen('profile')} 
        />
      </div>

      {/* Floating Action Button */}
      <div className="p-6">
        <button 
          onClick={() => { setUploadStep(1); setScreen('upload'); }}
          className="w-full text-white py-5 rounded-2xl text-xl font-semibold flex items-center justify-center gap-3 shadow-lg active:scale-98 transition-all"
          style={{ background: 'linear-gradient(135deg, #BC6C25 0%, #DDA15E 100%)' }}
        >
          <Camera size={28} /> Add New Entry
        </button>
      </div>
    </div>
  );

  // Community Board
  const CommunityBoard = () => (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FEFAE0' }}>
      <ModernHeader title="Community Board" onBack={() => setScreen('home')} />
      
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {communityPosts.map(post => (
          <article key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-md">
            {/* User header */}
            <div className="px-5 pt-5 pb-3 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold" style={{ background: 'linear-gradient(135deg, #606C38 0%, #283618 100%)' }}>
                {post.user[0]}
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold" style={{ color: '#283618' }}>{post.user}</p>
                <p className="text-base" style={{ color: '#606C38' }}>{post.time}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-sm font-medium capitalize" style={{ backgroundColor: '#FEFAE0', color: '#606C38' }}>
                {post.category}
              </span>
            </div>
            
            {/* Image */}
            <div className="h-72 flex items-center justify-center text-9xl" style={{ background: 'linear-gradient(135deg, #FEFAE0 0%, #DDA15E20 100%)' }}>
              {post.image}
            </div>
            
            {/* Caption and actions */}
            <div className="px-5 py-4">
              <p className="text-xl leading-relaxed mb-4" style={{ color: '#283618' }}>{post.caption}</p>
              
              <div className="flex gap-3">
                <button className="flex-1 py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 active:scale-98 transition-all" style={{ backgroundColor: '#FEFAE0', color: '#283618' }}>
                  <Heart size={22} style={{ color: '#BC6C25' }} /> 
                  <span>{post.likes}</span>
                </button>
                <button 
                  onClick={() => { setSelectedPost(post); setScreen('comments'); }}
                  className="flex-1 py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 active:scale-98 transition-all"
                  style={{ backgroundColor: '#FEFAE0', color: '#283618' }}
                >
                  <MessageCircle size={22} style={{ color: '#606C38' }} /> Comment
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  // Upload Flow
  const UploadFlow = () => (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FEFAE0' }}>
      <ModernHeader 
        title="New Entry" 
        onBack={() => { 
          if (uploadStep > 1) setUploadStep(uploadStep - 1);
          else setScreen('home');
        }} 
      />
      
      <div className="flex-1 flex flex-col px-6 py-6">
        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            {[1, 2, 3].map((step, idx) => (
              <React.Fragment key={step}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
                  uploadStep >= step 
                    ? 'text-white' 
                    : 'text-white opacity-40'
                }`} style={{ backgroundColor: uploadStep >= step ? '#606C38' : '#DDA15E' }}>
                  {uploadStep > step ? <Check size={24} /> : step}
                </div>
                {idx < 2 && (
                  <div className="flex-1 h-1 mx-2 rounded-full" style={{ backgroundColor: uploadStep > step ? '#606C38' : '#DDA15E40' }} />
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="text-center text-lg font-medium" style={{ color: '#606C38' }}>
            Step {uploadStep} of 3: {
              uploadStep === 1 ? 'Choose Photo' : 
              uploadStep === 2 ? 'Add Caption' : 
              'Categorize'
            }
          </p>
        </div>

        {uploadStep === 1 && (
          <div className="flex-1 flex flex-col">
            <div className="flex-1 bg-white rounded-3xl border-2 border-dashed flex items-center justify-center transition-colors" style={{ borderColor: '#DDA15E' }}>
              {uploadData.photo ? (
                <div className="text-9xl">{uploadData.photo}</div>
              ) : (
                <div className="text-center p-8">
                  <Camera size={64} className="mx-auto mb-4" style={{ color: '#DDA15E' }} />
                  <p className="text-2xl font-semibold mb-2" style={{ color: '#283618' }}>Add a photo</p>
                  <p className="text-lg" style={{ color: '#606C38' }}>Tap to select from camera or gallery</p>
                </div>
              )}
            </div>
            <button 
              onClick={() => { setUploadData({...uploadData, photo: '🌻'}); setUploadStep(2); }}
              className="mt-6 w-full text-white py-5 rounded-2xl text-xl font-semibold shadow-lg active:scale-98 transition-all"
              style={{ background: 'linear-gradient(135deg, #606C38 0%, #283618 100%)' }}
            >
              Continue
            </button>
          </div>
        )}

        {uploadStep === 2 && (
          <div className="flex-1 flex flex-col">
            <div className="rounded-3xl h-56 flex items-center justify-center text-9xl mb-6" style={{ background: 'linear-gradient(135deg, #FEFAE0 0%, #DDA15E30 100%)' }}>
              {uploadData.photo}
            </div>
            <div className="mb-2">
              <label className="text-lg font-semibold mb-3 block" style={{ color: '#283618' }}>
                What did you see?
              </label>
              <textarea 
                placeholder="Describe your discovery..."
                className="w-full p-5 text-xl border-2 rounded-2xl resize-none h-40 focus:outline-none"
                style={{ borderColor: '#DDA15E', color: '#283618' }}
                value={uploadData.caption}
                onChange={(e) => setUploadData({...uploadData, caption: e.target.value})}
              />
            </div>
            <button 
              onClick={() => setUploadStep(3)}
              className="mt-6 w-full text-white py-5 rounded-2xl text-xl font-semibold shadow-lg active:scale-98 transition-all"
              style={{ background: 'linear-gradient(135deg, #606C38 0%, #283618 100%)' }}
            >
              Continue
            </button>
          </div>
        )}

        {uploadStep === 3 && (
          <div className="flex-1 flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2" style={{ color: '#283618' }}>Choose category</h3>
              <p className="text-lg" style={{ color: '#606C38' }}>Optional - helps others find it</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { value: 'flower', emoji: '🌸', label: 'Flower' },
                { value: 'plant', emoji: '🌿', label: 'Plant' },
                { value: 'bird', emoji: '🐦', label: 'Bird' },
                { value: 'animal', emoji: '🐿️', label: 'Animal' }
              ].map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setUploadData({...uploadData, category: cat.value})}
                  className={`p-5 rounded-2xl text-xl font-semibold border-2 transition-all ${
                    uploadData.category === cat.value 
                      ? 'text-white shadow-lg scale-105' 
                      : 'bg-white'
                  }`}
                  style={{ 
                    backgroundColor: uploadData.category === cat.value ? '#606C38' : 'white',
                    borderColor: uploadData.category === cat.value ? '#606C38' : '#DDA15E',
                    color: uploadData.category === cat.value ? 'white' : '#283618'
                  }}
                >
                  <div className="text-4xl mb-2">{cat.emoji}</div>
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="mt-auto space-y-3">
              <button 
                onClick={() => { setScreen('journal'); setUploadStep(1); }}
                className="w-full text-white py-5 rounded-2xl text-xl font-semibold shadow-lg active:scale-98 transition-all"
                style={{ background: 'linear-gradient(135deg, #606C38 0%, #283618 100%)' }}
              >
                Save to Journal
              </button>
              <button 
                onClick={() => { setScreen('community'); setUploadStep(1); }}
                className="w-full py-5 rounded-2xl text-xl font-semibold border-2 active:scale-98 transition-all"
                style={{ backgroundColor: 'white', color: '#606C38', borderColor: '#606C38' }}
              >
                Save & Share to Community
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Journal Screen
  const JournalScreen = () => (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FEFAE0' }}>
      <ModernHeader title="My Journal" onBack={() => setScreen('home')} />
      
      <div className="px-4 py-4">
        <div className="bg-white rounded-2xl p-4 shadow-md">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-3xl font-bold" style={{ color: '#283618' }}>{journalEntries.length}</p>
              <p className="text-base" style={{ color: '#606C38' }}>Total Entries</p>
            </div>
            <div className="w-px h-12" style={{ backgroundColor: '#DDA15E' }} />
            <div>
              <p className="text-3xl font-bold" style={{ color: '#BC6C25' }}>{journalEntries.filter(e => e.shared).length}</p>
              <p className="text-base" style={{ color: '#606C38' }}>Shared</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-24 space-y-3">
        {journalEntries.map(entry => (
          <div 
            key={entry.id} 
            onClick={() => { setSelectedEntry(entry); setScreen('entry'); }}
            className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow active:scale-98"
          >
            <div className="flex items-start gap-4">
              <div className="text-6xl flex-shrink-0">{entry.photo}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-lg font-semibold" style={{ color: '#283618' }}>{entry.date}</p>
                  {entry.shared && (
                    <span className="px-2 py-1 rounded-lg text-xs font-medium flex-shrink-0 ml-2" style={{ backgroundColor: '#FEFAE0', color: '#606C38' }}>
                      Shared
                    </span>
                  )}
                </div>
                <p className="text-base line-clamp-2" style={{ color: '#606C38' }}>{entry.preview}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 pt-8" style={{ background: 'linear-gradient(to top, #FEFAE0 60%, transparent)' }}>
        <button 
          onClick={() => { setUploadStep(1); setScreen('upload'); }}
          className="w-full text-white py-5 rounded-2xl text-xl font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all"
          style={{ background: 'linear-gradient(135deg, #BC6C25 0%, #DDA15E 100%)' }}
        >
          <Plus size={28} /> Add New Entry
        </button>
      </div>
    </div>
  );

  // Entry Detail Screen
  const EntryDetail = () => (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FEFAE0' }}>
      <ModernHeader title="Entry Details" onBack={() => setScreen('journal')} />
      
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="bg-white rounded-3xl overflow-hidden shadow-md mb-6">
          <div className="h-80 flex items-center justify-center text-9xl" style={{ background: 'linear-gradient(135deg, #FEFAE0 0%, #DDA15E30 100%)' }}>
            {selectedEntry?.photo}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xl font-bold" style={{ color: '#283618' }}>{selectedEntry?.date}</p>
            {selectedEntry?.shared && (
              <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: '#FEFAE0', color: '#606C38' }}>
                Shared with community
              </span>
            )}
          </div>
          <p className="text-xl leading-relaxed" style={{ color: '#283618' }}>
            {selectedEntry?.fullText}
          </p>
        </div>
      </div>
    </div>
  );

  // QR Scan Screen
  const ScanScreen = () => (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FEFAE0' }}>
      <ModernHeader title="Scan Plant Tag" onBack={() => setScreen('home')} />
      
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm aspect-square bg-white rounded-3xl shadow-xl flex items-center justify-center mb-8 relative overflow-hidden">
          <div className="absolute inset-0 border-4 rounded-3xl m-12 animate-pulse" style={{ borderColor: '#BC6C25' }} />
          <QrCode size={120} style={{ color: '#DDA15E' }} />
        </div>
        
        <div className="text-center max-w-md">
          <h2 className="text-3xl font-bold mb-3" style={{ color: '#283618' }}>Point at QR code</h2>
          <p className="text-xl mb-4" style={{ color: '#606C38' }}>
            Find QR codes on plant markers around the grounds
          </p>
          <div className="bg-white rounded-2xl p-4 mt-6 shadow-md" style={{ borderLeft: '4px solid #DDA15E' }}>
            <p className="text-lg" style={{ color: '#283618' }}>
              💡 You'll see photos and notes from other residents
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // Profile Screen
  const ProfileScreen = () => (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FEFAE0' }}>
      <ModernHeader title="Profile" onBack={() => setScreen('home')} />
      
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {/* User Info Card */}
        <div className="rounded-3xl p-6 text-center shadow-lg relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #606C38 0%, #283618 100%)' }}>
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20" style={{ background: '#DDA15E', transform: 'translate(30%, -30%)' }} />
          <div className="relative z-10">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-4" style={{ color: '#606C38' }}>
              G
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">Gene Greenfield</h2>
            <p className="text-xl" style={{ color: '#DDA15E' }}>Sunnyside Resident</p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-3xl p-6 shadow-md">
          <h3 className="text-xl font-bold mb-4" style={{ color: '#283618' }}>My Activity</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg" style={{ color: '#606C38' }}>Journal Entries</span>
              <span className="text-2xl font-bold" style={{ color: '#606C38' }}>23</span>
            </div>
            <div className="h-px" style={{ backgroundColor: '#DDA15E40' }} />
            <div className="flex justify-between items-center">
              <span className="text-lg" style={{ color: '#606C38' }}>Shared Photos</span>
              <span className="text-2xl font-bold" style={{ color: '#BC6C25' }}>15</span>
            </div>
            <div className="h-px" style={{ backgroundColor: '#DDA15E40' }} />
            <div className="flex justify-between items-center">
              <span className="text-lg" style={{ color: '#606C38' }}>Likes Given</span>
              <span className="text-2xl font-bold" style={{ color: '#DDA15E' }}>47</span>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-3xl p-6 shadow-md">
          <h3 className="text-xl font-bold mb-4" style={{ color: '#283618' }}>Settings</h3>
          <div className="space-y-5">
            <div>
              <label className="text-lg font-medium mb-2 block" style={{ color: '#283618' }}>Text Size</label>
              <select className="w-full p-4 text-lg border-2 rounded-xl focus:outline-none bg-white" style={{ borderColor: '#DDA15E', color: '#283618' }}>
                <option>Normal</option>
                <option>Large</option>
                <option>Extra Large</option>
              </select>
            </div>
            <div>
              <label className="text-lg font-medium mb-2 block" style={{ color: '#283618' }}>Contrast Mode</label>
              <select className="w-full p-4 text-lg border-2 rounded-xl focus:outline-none bg-white" style={{ borderColor: '#DDA15E', color: '#283618' }}>
                <option>Standard</option>
                <option>High Contrast</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Helper Components
  const ModernHeader = ({ title, onBack }) => (
    <div className="bg-white px-4 py-4 flex items-center shadow-sm">
      <button 
        onClick={onBack} 
        className="mr-3 p-2 rounded-xl transition-colors active:scale-95"
        style={{ color: '#283618' }}
      >
        <ArrowLeft size={28} />
      </button>
      <h1 className="text-2xl font-bold" style={{ color: '#283618' }}>{title}</h1>
    </div>
  );

  const NavCard = ({ icon, title, subtitle, onClick }) => (
    <button 
      onClick={onClick}
      className="w-full bg-white p-5 rounded-2xl flex items-center gap-4 shadow-md hover:shadow-lg transition-all active:scale-98"
    >
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #DDA15E30 0%, #BC6C2530 100%)', color: '#606C38' }}>
        {icon}
      </div>
      <div className="text-left flex-1">
        <p className="text-xl font-semibold" style={{ color: '#283618' }}>{title}</p>
        <p className="text-base" style={{ color: '#606C38' }}>{subtitle}</p>
      </div>
    </button>
  );

  // Render appropriate screen
  return (
    <div className="w-full max-w-md mx-auto h-screen bg-white shadow-2xl overflow-hidden">
      {screen === 'home' && <HomeScreen />}
      {screen === 'community' && <CommunityBoard />}
      {screen === 'upload' && <UploadFlow />}
      {screen === 'journal' && <JournalScreen />}
      {screen === 'entry' && <EntryDetail />}
      {screen === 'scan' && <ScanScreen />}
      {screen === 'profile' && <ProfileScreen />}
    </div>
  );
}