import React from 'react';
import './Pages.css';

const Resources = () => {
  const list = [
    { name: 'React Official Docs', url: 'https://reactjs.org' },
    { name: 'Microsoft .NET Docs', url: 'https://docs.microsoft.com/dotnet' },
    { name: 'SQL Server Tutorials', url: '#' },
    { name: 'FreeCodeCamp', url: 'https://www.freecodecamp.org' }
  ];

  return (
    <div className="page-container">
      <h2 className="title">Resources</h2>
      <ul className="clean-list">
        {list.map((r, i) => (
          <li key={i}><a href={r.url} target="_blank" rel="noreferrer">{r.name}</a></li>
        ))}
      </ul>
    </div>
  );
};

export default Resources;
