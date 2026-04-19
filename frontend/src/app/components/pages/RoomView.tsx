import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { DoorOpen, RotateCcw, Info, Maximize2, Sparkles } from 'lucide-react';


const roomFaces = [
  {
    label: 'Hostel Entrance',
    subtitle: 'Dorm door and foyer',
    image: 'https://png.pngtree.com/thumb_back/fh260/background/20220502/pngtree-wewelsburg-sightseeing-old-hostel-photo-image_13339050.jpg',
    transform: 'translateZ(200px)'
  },
  {
    label: 'Window View',
    subtitle: 'Campus view and daylight',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5',
    transform: 'translateZ(-200px) rotateY(180deg)'
  },
  {
    label: 'Study Area',
    subtitle: 'Student desk and chairs',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
    transform: 'rotateY(-90deg) translateZ(200px)'
  },
  {
    label: 'Sleeping Area',
    subtitle: 'Bunk beds and storage',
    image: 'https://img.freepik.com/premium-photo/hostel-dorm-room-with-beds-arranged-modern-design-double-single-beds-with-bunk-beds_1268487-7426.jpg',
    transform: 'rotateY(90deg) translateZ(200px)'
  },
  {
    label: 'Bathroom',
    subtitle: 'washbasin and shower',
    image: 'https://thumbs.dreamstime.com/b/washbasins-hostel-wash-basins-shower-workers-dormitory-152597642.jpg?w=576',
    transform: 'rotateX(90deg) translateZ(200px)'
  },
  {
    label: 'sitting area',
    subtitle: 'wooden furniture',
    image: 'https://images.unsplash.com/photo-1567031264725-aa87776efca4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvc3RlbCUyMG1lc3MlMjBwaWN0dXJlc3xlbnwwfHwwfHx8MA%3D%3D',
    transform: 'rotateX(-90deg) translateZ(200px)'
  }
];

const rooms = [
  {
    id: 'A-201',
    title: 'Hostel Room A-201',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    description: 'A modern hostel room with bunk-style beds, dedicated study area, and shared storage.',
    features: ['Bunk Bed', 'Study Desk', 'High-speed WiFi', 'Shared Bathroom', 'Natural Light']
  },
  {
    id: 'B-102',
    title: 'Hostel Room B-102',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    description: 'Comfortable student living space with stylish bedding, locker storage, and a friendly atmosphere.',
    features: ['Private Locker', 'Cozy Bed', 'Study Zone', 'Ambient Lighting']
  },
  {
    id: 'C-305',
    title: 'Hostel Room C-305',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    description: 'Spacious deluxe hostel room with study corner, smart lighting, and modern finishes.',
    features: ['Deluxe Layout', 'Smart Lighting', 'Quiet Zone', 'Shared Common Area']
  }
];

export function RoomView() {
  const [rotation, setRotation] = useState({ x: -10, y: 25 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [roomViewerOpen, setRoomViewerOpen] = useState(false);
  const roomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!isDragging && autoRotate) {
        setRotation((prev) => ({ x: prev.x, y: prev.y + 0.2 }));
      }
    }, 40);
    return () => window.clearInterval(interval);
  }, [isDragging, autoRotate]);

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleDragStart = (e: React.PointerEvent) => {
    setIsDragging(true);
    setAutoRotate(false);
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handleDragMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startPos.x;
    const deltaY = e.clientY - startPos.y;

    setRotation((prev) => ({
      x: prev.x - deltaY * 0.35,
      y: prev.y + deltaX * 0.35
    }));
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    setTimeout(() => setAutoRotate(true), 300);
  };

  const resetView = () => {
    setRotation({ x: -10, y: 25 });
    setAutoRotate(true);
  };

  const goFullscreen = async () => {
    const element = document.documentElement;
    if (element.requestFullscreen) {
      try {
        await element.requestFullscreen();
      } catch (error) {
        console.error('Fullscreen failed', error);
      }
    }
  };

  const openRoomViewer = async (room: (typeof rooms)[number]) => {
    setSelectedRoom(room);
    setRoomViewerOpen(true);
    await goFullscreen();
  };

  const closeRoomViewer = async () => {
    setRoomViewerOpen(false);
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }
  };

  const rotateToFace = (index: number) => {
    const angles = [0, 180, -90, 90, 90, -90];
    const pitches = [0, 0, 0, 0, 90, -90];
    setRotation({ x: pitches[index], y: angles[index] });
    setAutoRotate(false);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <DoorOpen className="w-8 h-8 text-primary" />
              360° Room View
            </h1>
            <p className="text-muted-foreground mt-1">
              Drag to rotate the room and explore full image-backed surfaces in motion.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary">
            <Sparkles className="w-4 h-4" />
            Fully animated preview
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center gap-3 bg-primary/10 border-primary/30"
      >
        <Info className="w-5 h-5 text-primary" />
        <p className="text-sm">
          Click and drag on the cube, or choose a room face below to jump into that perspective.
        </p>
      </motion.div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <button
          onClick={resetView}
          className="px-4 py-2 glass-card rounded-lg hover:bg-accent transition-all flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset View
        </button>
        <button
          onClick={goFullscreen}
          className="px-4 py-2 glass-card rounded-lg hover:bg-accent transition-all flex items-center gap-2"
        >
          <Maximize2 className="w-4 h-4" />
          {fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        </button>
      </div>

      <motion.div
        ref={roomRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-[32px] overflow-hidden border border-primary/20"
        style={{ minHeight: '650px', perspective: '1300px' }}
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        onPointerLeave={handleDragEnd}
      >
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transformStyle: 'preserve-3d',
            transition: isDragging ? 'none' : 'transform 0.35s ease-out',
            cursor: isDragging ? 'grabbing' : 'grab',
            minHeight: '650px'
          }}
        >
          <div
            style={{
              width: '460px',
              height: '460px',
              position: 'relative',
              transformStyle: 'preserve-3d'
            }}
          >
            {roomFaces.map((face) => (
              <div
                key={face.label}
                onClick={face.label === 'Entrance' ? () => openRoomViewer(rooms[0]) : undefined}
                className={`absolute w-full h-full rounded-3xl shadow-2xl overflow-hidden ${face.label === 'Entrance' ? 'cursor-pointer hover:scale-[1.01] transition-transform duration-200' : ''}`}
                style={{
                  transform: face.transform,
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.45)), url(${face.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  border: '1px solid rgba(255,255,255,0.08)'
                }}
              >
                <div className="w-full h-full flex flex-col justify-end p-5 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-lg font-semibold text-white">{face.label}</p>
                  <p className="text-sm text-gray-200">{face.subtitle}</p>
                  {face.label === 'Entrance' && (
                    <p className="mt-2 text-xs uppercase tracking-[0.25em] text-cyan-200">Click door to open room</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="space-y-3">
        <h2 className="text-xl font-semibold">Jump to any room face</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {roomFaces.map((face, index) => (
            <motion.button
              key={face.label}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => rotateToFace(index)}
              className="glass-card overflow-hidden rounded-3xl border border-primary/15 p-0 text-left"
            >
              <div
                className="h-28 bg-cover bg-center"
                style={{ backgroundImage: `url(${face.image})` }}
              />
              <div className="p-4">
                <p className="font-semibold">{face.label}</p>
                <p className="text-sm text-muted-foreground">{face.subtitle}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {roomViewerOpen && selectedRoom && (
        <div className="fixed inset-0 z-50 bg-black/95 text-white p-6 overflow-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Room Portal</p>
              <h2 className="text-4xl font-bold">{selectedRoom.title}</h2>
            </div>
            <button
              onClick={closeRoomViewer}
              className="px-4 py-2 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/15 transition"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.title}
                className="w-full h-[70vh] object-cover"
              />
            </div>
            <div className="space-y-6">
              <div className="glass-card p-6 rounded-3xl border border-white/10 bg-white/5">
                <p className="text-lg text-cyan-200 mb-2">{selectedRoom.description}</p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {selectedRoom.features.map((feature) => (
                    <div key={feature} className="glass-card rounded-2xl p-4 border border-white/10 bg-white/5">
                      <p className="text-sm text-muted-foreground">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6 rounded-3xl border border-white/10 bg-white/5">
                <p className="text-sm text-muted-foreground mb-3">Jump to another room</p>
                <div className="grid grid-cols-1 gap-3">
                  {rooms.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => openRoomViewer(room)}
                      className="w-full rounded-2xl border border-white/10 px-4 py-3 text-left hover:bg-white/10 transition"
                    >
                      <p className="font-semibold">{room.title}</p>
                      <p className="text-sm text-muted-foreground">{room.features.slice(0, 3).join(' · ')}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Room Number', value: 'A-201' },
          { label: 'Floor', value: '2nd Floor' },
          { label: 'Room Type', value: 'Double Sharing' },
          { label: 'Area', value: '180 sq ft' },
          { label: 'Amenities', value: 'AC, WiFi, Attached Bath' },
          { label: 'Occupancy', value: '2/2' }
        ].map((detail, index) => (
          <motion.div
            key={detail.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass-card p-4 rounded-xl"
          >
            <p className="text-sm text-muted-foreground mb-1">{detail.label}</p>
            <p className="font-bold text-primary">{detail.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
