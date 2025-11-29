import React, { useEffect, useState } from 'react';
import './RosePetals.css';

const RosePetals = () => {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const petalArray = [];
    const petalCount = 80;

    for (let i = 0; i < petalCount; i++) {
      petalArray.push({
        id: i,
        left: Math.random() * 100,
        animationDelay: Math.random() * 5,
        animationDuration: 5 + Math.random() * 5,
        size: 10 + Math.random() * 15,
        rotation: Math.random() * 360,
      });
    }

    setPetals(petalArray);
  }, []);

  return (
    <div className="rose-petals-container">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="rose-petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.animationDelay}s`,
            animationDuration: `${petal.animationDuration}s`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            transform: `rotate(${petal.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export default RosePetals;
