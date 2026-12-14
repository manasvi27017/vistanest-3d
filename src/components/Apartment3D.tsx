"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";

const rooms = [
  { name: "Living Room", position: [-2, 0.12, 1] as [number, number, number], color: "#d8b68c", description: "A spacious living area for relaxing and entertaining." },
  { name: "Bedroom", position: [2, 0.12, 1] as [number, number, number], color: "#9eb8d2", description: "A comfortable bedroom with space for a double bed." },
  { name: "Kitchen", position: [-2, 0.12, -2] as [number, number, number], color: "#b6c99b", description: "A modern kitchen designed for everyday cooking." },
  { name: "Balcony", position: [2, 0.12, -2] as [number, number, number], color: "#d7d0a0", description: "An open balcony for fresh air and outdoor relaxation." },
];

function ApartmentModel({
  onSelect,
}: {
  onSelect: (name: string) => void;
}) {
  return (
    <group>
      {/* Apartment floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[9, 7]} />
        <meshStandardMaterial color="#eee9df" />
      </mesh>

      {/* Outer walls */}
      <mesh position={[0, 1, -3.5]}>
        <boxGeometry args={[9, 2, 0.15]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[-4.5, 1, 0]}>
        <boxGeometry args={[0.15, 2, 7]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[4.5, 1, 0]}>
        <boxGeometry args={[0.15, 2, 7]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Internal room dividers */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[0.12, 1.6, 6.8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.8, -0.5]}>
        <boxGeometry args={[9, 1.6, 0.12]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Room floor colors */}
      {rooms.map((room) => (
        <mesh
          key={room.name}
          rotation={[-Math.PI / 2, 0, 0]}
          position={room.position}
        >
          <planeGeometry args={[4.2, 2.8]} />
          <meshStandardMaterial color={room.color} />
        </mesh>
      ))}

      {/* Simple furniture blocks */}
      <mesh position={[-2.5, 0.35, 1.4]}>
        <boxGeometry args={[1.6, 0.5, 0.8]} />
        <meshStandardMaterial color="#8b674f" />
      </mesh>
      <mesh position={[2.2, 0.35, 1.3]}>
        <boxGeometry args={[1.5, 0.5, 1.8]} />
        <meshStandardMaterial color="#52728d" />
      </mesh>
      <mesh position={[-2.2, 0.35, -2.1]}>
        <boxGeometry args={[1.6, 0.6, 0.7]} />
        <meshStandardMaterial color="#71845d" />
      </mesh>

      {/* Clickable room labels */}
      {rooms.map((room) => (
        <Html
          key={room.name}
          position={[room.position[0], 0.35, room.position[2]]}
          center
          distanceFactor={9}
        >
          <button
            onClick={() => onSelect(room.name)}
            style={{
              background: "#172b4d",
              color: "white",
              border: "2px solid white",
              borderRadius: "20px",
              padding: "7px 11px",
              cursor: "pointer",
              fontSize: "12px",
              whiteSpace: "nowrap",
            }}
          >
            {room.name}
          </button>
        </Html>
      ))}
    </group>
  );
}

export default function Apartment3D() {
  const [selectedRoom, setSelectedRoom] = useState("Living Room");
  const room = rooms.find((item) => item.name === selectedRoom)!;

  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          height: "430px",
          width: "100%",
          background: "#e8edf3",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        <Canvas camera={{ position: [9, 9, 10], fov: 45 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 10, 5]} intensity={2} />
          <ApartmentModel onSelect={setSelectedRoom} />
          <OrbitControls
            makeDefault
            minDistance={7}
            maxDistance={18}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>
      </div>

      <div
        style={{
          marginTop: "12px",
          padding: "14px",
          background: "#f3f5f8",
          borderRadius: "12px",
          color: "#172b4d",
        }}
      >
        <strong>{room.name}</strong>
        <p style={{ margin: "6px 0 0", fontSize: "14px" }}>
          {room.description}
        </p>
        <small>Click another room label in the 3D apartment to explore it.</small>
      </div>
    </div>
  );
}
