// content.js - YT Thumbnail Dummy

/**
 * We reconstruct a YouTube-style video card purely from scratch using 
 * document.createElement to bypass ALL Polymer binding, Lazy-Loading, 
 * Shadow DOM, and TrustedHTML issues.
 */
function createDummyVideoCard(data) {
    // Treat the container as standard grid item. 
    // We use "ytd-rich-item-renderer" as the tag so YouTube's CSS Grid correctly sizes it.
    const card = document.createElement('ytd-rich-item-renderer');
    card.dataset.ytDummy = 'true';
    card.style.display = 'block';

    const contentDiv = document.createElement('div');
    contentDiv.id = 'content';
    contentDiv.style.width = '100%';
    contentDiv.style.display = 'block';
    
    // --- THUMBNAIL SECTION ---
    const thumbWrapper = document.createElement('div');
    thumbWrapper.style.position = 'relative';
    thumbWrapper.style.width = '100%';
    thumbWrapper.style.aspectRatio = '16 / 9';
    thumbWrapper.style.borderRadius = '12px';
    thumbWrapper.style.overflow = 'hidden';
    thumbWrapper.style.marginBottom = '12px';
    thumbWrapper.style.backgroundColor = '#181818';

    if (data.thumbnail) {
        const thumbImg = document.createElement('img');
        thumbImg.src = data.thumbnail;
        thumbImg.style.width = '100%';
        thumbImg.style.height = '100%';
        thumbImg.style.objectFit = 'cover';
        thumbImg.style.display = 'block';
        thumbWrapper.appendChild(thumbImg);
    }
    contentDiv.appendChild(thumbWrapper);

    // --- METADATA SECTION ---
    const detailsDiv = document.createElement('div');
    detailsDiv.style.display = 'flex';
    detailsDiv.style.flexDirection = 'row';
    detailsDiv.style.alignItems = 'flex-start';

    // Avatar
    const avatarWrapper = document.createElement('div');
    avatarWrapper.style.width = '36px';
    avatarWrapper.style.height = '36px';
    avatarWrapper.style.borderRadius = '50%';
    avatarWrapper.style.marginRight = '12px';
    avatarWrapper.style.flexShrink = '0';
    avatarWrapper.style.backgroundColor = '#2a2a2a';
    avatarWrapper.style.overflow = 'hidden';

    if (data.avatar) {
        const avatarImg = document.createElement('img');
        avatarImg.src = data.avatar;
        avatarImg.style.width = '100%';
        avatarImg.style.height = '100%';
        avatarImg.style.objectFit = 'cover';
        avatarImg.style.display = 'block';
        avatarWrapper.appendChild(avatarImg);
    }
    detailsDiv.appendChild(avatarWrapper);

    // Text Content
    const textDiv = document.createElement('div');
    textDiv.style.display = 'flex';
    textDiv.style.flexDirection = 'column';
    textDiv.style.minWidth = '0'; // Allows text truncation

    // Title
    const titleText = document.createElement('div');
    titleText.textContent = data.title || '';
    titleText.style.color = 'var(--yt-spec-text-primary, #f1f1f1)';
    titleText.style.fontSize = '1.6rem';
    titleText.style.fontWeight = '500';
    titleText.style.lineHeight = '2.2rem';
    titleText.style.marginBottom = '4px';
    titleText.style.display = '-webkit-box';
    titleText.style.webkitLineClamp = '2';
    titleText.style.webkitBoxOrient = 'vertical';
    titleText.style.overflow = 'hidden';
    textDiv.appendChild(titleText);

    // Channel Name
    const channelText = document.createElement('div');
    channelText.textContent = data.channel || '';
    channelText.style.color = 'var(--yt-spec-text-secondary, #aaaaaa)';
    channelText.style.fontSize = '1.4rem';
    channelText.style.lineHeight = '2.0rem';
    textDiv.appendChild(channelText);

    // Views & Time
    const metaText = document.createElement('div');
    metaText.style.color = 'var(--yt-spec-text-secondary, #aaaaaa)';
    metaText.style.fontSize = '1.4rem';
    metaText.style.lineHeight = '2.0rem';
    
    let metaString = '';
    if (data.views) metaString += data.views;
    if (data.views && data.time) metaString += ' • ';
    if (data.time) metaString += data.time;
    
    metaText.textContent = metaString;
    textDiv.appendChild(metaText);

    detailsDiv.appendChild(textDiv);
    contentDiv.appendChild(detailsDiv);
    card.appendChild(contentDiv);

    return card;
}

function injectDummyVideo(data) {
    if (document.querySelector('[data-yt-dummy="true"]')) return;

    const items = document.querySelectorAll('ytd-rich-item-renderer');
    if (items.length === 0) return;

    // To prevent injection failures midway through YouTube's layout shifts,
    // we find the parent container explicitly from the first valid item.
    const firstItem = items[0];
    const targetContainer = firstItem.parentElement;
    if (!targetContainer) return;

    // Create the pure HTML card exactly mimicking YouTube
    const newCard = createDummyVideoCard(data);
    
    // Insert after the first item
    if (firstItem.nextSibling) {
        targetContainer.insertBefore(newCard, firstItem.nextSibling);
    } else {
        targetContainer.appendChild(newCard);
    }
}

function init() {
    chrome.storage.local.get(['thumbnail', 'avatar', 'title', 'channel', 'views', 'time'], (data) => {
        if (!data.title && !data.thumbnail) return;

        // Interval polling guarantees our item stays injected, bypassing complex SPA DOM destruction
        // without slowing down the browser via intensive MutationObservers.
        setInterval(() => {
            const items = document.querySelectorAll('ytd-rich-item-renderer');
            if (items.length > 0) {
                if (!document.querySelector('[data-yt-dummy="true"]')) {
                    console.log("YT Thumbnail Dummy: Interval detected missing Dummy Video. Injecting...");
                    injectDummyVideo(data);
                }
            }
        }, 800);
        
        // Setup initial fire
        setTimeout(() => injectDummyVideo(data), 200);
    });
}

init();
