'use client';

import { useState } from 'react';

import { featureImages } from '../../data/home-content';
import { homeCopy, type HomeCopy } from '../../i18n/home/en';

type ProductShowcaseProps = {
  featuresCopy?: HomeCopy['features']['items'];
  showcaseCopy?: HomeCopy['hero']['showcase'];
};

/** Account layers inspired by React Bits Card Swap; native buttons keep every
 * state accessible on touch and keyboard, without relying on drag gestures. */
export default function ProductShowcase({
  featuresCopy = homeCopy.features.items,
  showcaseCopy = homeCopy.hero.showcase,
}: ProductShowcaseProps) {
  const [active, setActive] = useState(0);

  const showcaseFeatures = featuresCopy.slice(0, 3).map((item, index) => ({
    ...item,
    img: featureImages[index],
  }));

  return (
    <div className="product-showcase">
      <div className="account-deck" aria-label={showcaseCopy.deckAriaLabel}>
        {showcaseFeatures.map((feature, index) => {
          const position = (index - active + 3) % 3;
          return (
            <div
              className={`account-layer account-layer-${index} layer-position-${position}`}
              key={feature.img}
              aria-hidden={position !== 0}
            >
              <div className="account-tab">
                <span className="account-dot" />
                {feature.title}
              </div>
              <div className="account-preview">
                <img
                  src={feature.img}
                  alt={feature.alt}
                  width="1142"
                  height="2030"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="deck-controls">
        {showcaseFeatures.map((feature, index) => (
          <button
            key={feature.img}
            type="button"
            aria-label={`${showcaseCopy.showFeaturePrefix} ${feature.title}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            <span />
          </button>
        ))}
      </div>
    </div>
  );
}
