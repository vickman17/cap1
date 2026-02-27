import React from 'react'

export default function ImageCard({ title, text, imgSrc }) {
  return (
    <div className="img-card">
      <div className="img-frame">
        {imgSrc ? (
          <img className="img-cover" src={imgSrc} alt={title} />
        ) : (
          <div className="img-placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="img-card-body">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  )
}
