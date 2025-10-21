import React, { useState } from 'react';
import './GroupsWidget.css';

export default function GroupsWidget({ groups }) {
  const [hoveredGroupId, setHoveredGroupId] = useState(null);

  return (
    <div className="groups-widget-sidebar">
      <h3>Групи товарів</h3>
      {groups.map(group => (
        <div
          key={group.id}
          className="group-card"
          onMouseEnter={() => setHoveredGroupId(group.id)}
          onMouseLeave={() => setHoveredGroupId(null)}
        >
          <img src={group.imageUrl} alt={group.name} className="group-image" />
          <div className="group-name">{group.name}</div>
          {hoveredGroupId === group.id && (
            <div className="group-description">
              {group.description}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

