"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function ProfileCard() {
  const [epoch, setEpoch] = useState(0);
  const [avatarSrc, setAvatarSrc] = useState(
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=640&q=80"
  );
  const [avatarUrl, setAvatarUrl] = useState("");
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    setEpoch(Date.now());
    const interval = setInterval(() => setEpoch(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  const handleApplyUrl = () => {
    if (avatarUrl.trim()) setAvatarSrc(avatarUrl.trim());
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setAvatarSrc(url);
  };

  return (
    <article className="profile-card" data-testid="test-profile-card" aria-labelledby="profile-name">
      <div className="profile-layout">
        <div className="profile-hero" aria-hidden="true">
          <div className="profile-hero-media" />
          <div className="profile-floating-row">
            <figure className="profile-avatar-figure">
              <Image
                src={avatarSrc}
                alt="Portrait of Feti Bekwe, product designer and frontend developer"
                className="profile-avatar"
                data-testid="test-user-avatar"
                id="profile-avatar"
                width={154}
                height={154}
                unoptimized
              />
            </figure>
            <div className="profile-brand-pill">
              <span className="brand-icon" />
              <span>Product Design</span>
            </div>
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-overview">
            <header className="profile-header">
              <div className="profile-intro">
                <p className="profile-kicker">Product Designer • Frontend Developer</p>
                <h1 id="profile-name" data-testid="test-user-name">Feti Bekwe</h1>
                <p className="profile-role">Accessible systems, prototypes, and practical UI thinking</p>
                <p className="profile-bio" data-testid="test-user-bio">
                  Feti designs thoughtful interfaces for complex products, with a focus on accessibility,
                  prototyping, and turning ambiguous product goals into clean, practical UI systems.
                </p>
              </div>
              <button type="button" className="profile-save-button" aria-label="Save profile">
                <span className="bookmark-icon" aria-hidden="true" />
              </button>
            </header>

            <section className="profile-time-section" aria-labelledby="profile-time-label">
              <span className="section-label" id="profile-time-label">Live Epoch</span>
              <time
                className="profile-time"
                data-testid="test-user-time"
                id="profile-time"
                aria-live="polite"
                dateTime={epoch ? new Date(epoch).toISOString() : undefined}
              >
                {epoch || 0}
              </time>
            </section>

            <section className="profile-secondary" id="profile-connect" aria-label="Profile details">
              <nav className="profile-socials" aria-label="Social links">
                <span className="section-label">Social Links</span>
                <ul className="social-links" data-testid="test-user-social-links" role="list">
                  <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" data-testid="test-user-social-github">GitHub</a></li>
                  <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" data-testid="test-user-social-linkedin">LinkedIn</a></li>
                  <li><a href="https://x.com" target="_blank" rel="noopener noreferrer" data-testid="test-user-social-twitter">X</a></li>
                </ul>
              </nav>

              <div className="profile-lists">
                <section className="profile-section" aria-labelledby="profile-hobbies-label">
                  <h2 className="section-label" id="profile-hobbies-label">Hobbies</h2>
                  <ul className="pill-list" data-testid="test-user-hobbies">
                    <li>Street photography</li>
                    <li>Trail running</li>
                    <li>Sketching interfaces</li>
                  </ul>
                </section>

                <section className="profile-section" aria-labelledby="profile-dislikes-label">
                  <h2 className="section-label" id="profile-dislikes-label">Dislikes</h2>
                  <ul className="pill-list dislikes" data-testid="test-user-dislikes">
                    <li>Unreadable contrast</li>
                    <li>Ambiguous specs</li>
                    <li>Notification overload</li>
                  </ul>
                </section>
              </div>

              <section className="profile-section profile-avatar-tools" aria-labelledby="profile-avatar-tools-label">
                <h2 className="section-label" id="profile-avatar-tools-label">Avatar Source</h2>
                <div className="avatar-tools-grid">
                  <div className="avatar-field">
                    <label htmlFor="avatar-url-input">Image URL</label>
                    <input
                      type="url"
                      id="avatar-url-input"
                      placeholder="https://example.com/avatar.jpg"
                      value={avatarUrl}
                      onChange={(e) => setAvatarUrl(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyUrl()}
                    />
                  </div>
                  <button type="button" id="apply-avatar-url-btn" onClick={handleApplyUrl}>
                    Confirm
                  </button>
                  <div className="avatar-field">
                    <label htmlFor="avatar-file-input">Upload profile image</label>
                    <input
                      type="file"
                      id="avatar-file-input"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
              </section>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
