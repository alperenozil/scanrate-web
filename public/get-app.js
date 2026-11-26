(function () {
  const ANDROID_URL = 'https://play.google.com/store/apps/details?id=ozil.tech.scanrate';
  const IOS_URL = 'https://apps.apple.com/us/app/scanrate/id6749684353';
  let deepLinkUrl = 'scanrate://home';

  window.setScanRateDeepLink = function (url) {
    if (!url) return;
    deepLinkUrl = url;
    const openAppLink = document.getElementById('get-app-open-link');
    if (openAppLink) {
      openAppLink.href = deepLinkUrl;
    }
  };

  function ensureDialogStyles() {
    if (document.getElementById('get-app-dialog-styles')) return;
    const style = document.createElement('style');
    style.id = 'get-app-dialog-styles';
    style.textContent = `
      dialog#get-app-dialog:modal {
        overscroll-behavior: contain;
        margin: auto;
      }
      dialog#get-app-dialog::backdrop {
        overflow: hidden;
        overscroll-behavior: contain;
        background-color: rgba(11, 28, 48, 0.45);
        backdrop-filter: blur(4px);
      }
    `;
    document.head.appendChild(style);
  }

  function createDialog() {
    let dialog = document.getElementById('get-app-dialog');
    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.id = 'get-app-dialog';
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-labelledby', 'get-app-dialog-title');
    dialog.className = 'w-[calc(100%-2rem)] max-w-md rounded-xl bg-surface-container-lowest text-on-surface p-6 shadow-xl border border-surface-container';

    dialog.innerHTML = `
      <div class="flex items-start justify-between gap-4 mb-4">
        <div>
          <span class="inline-block font-label-sm text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">SCANRATE MOBILE</span>
          <h1 id="get-app-dialog-title" class="font-headline-md text-xl font-bold text-primary tracking-tight">Get the ScanRate App</h1>
        </div>
        <form method="dialog">
          <button type="submit" aria-label="Close" class="w-8 h-8 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
        </form>
      </div>
      <p class="font-body-md text-sm text-on-surface-variant mb-5 leading-relaxed">
        Scan barcodes in-store with your camera and read real consumer reviews instantly.
      </p>
      <div class="flex flex-col gap-3">
        <a href="${IOS_URL}" target="_blank" rel="noopener noreferrer" autofocus class="flex items-center justify-between px-4 py-3 rounded-lg bg-primary-container text-on-primary hover:bg-primary transition-colors">
          <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-[22px]">phone_iphone</span>
            <div class="flex flex-col">
              <span class="text-[11px] opacity-80 leading-none mb-0.5">Download on the</span>
              <span class="font-label-md text-sm font-semibold leading-tight">App Store (iOS)</span>
            </div>
          </div>
          <span class="material-symbols-outlined text-[18px] opacity-80">open_in_new</span>
        </a>
        <a href="${ANDROID_URL}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-4 py-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface transition-colors">
          <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-[22px] text-secondary">android</span>
            <div class="flex flex-col">
              <span class="text-[11px] text-on-surface-variant leading-none mb-0.5">Get it on</span>
              <span class="font-label-md text-sm font-semibold leading-tight">Google Play (Android)</span>
            </div>
          </div>
          <span class="material-symbols-outlined text-[18px] text-on-surface-variant">open_in_new</span>
        </a>
      </div>
      <div class="mt-5 pt-4 border-t border-surface-container flex items-center justify-between gap-3">
        <span class="text-xs text-on-surface-variant">Already installed?</span>
        <a id="get-app-open-link" href="${deepLinkUrl}" class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
          <span>Open in App</span>
          <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
        </a>
      </div>
    `;

    // Fallback light-dismiss for browsers without <dialog closedby> support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
      });
    }

    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });

    document.body.appendChild(dialog);
    return dialog;
  }

  function initGetApp() {
    const btn = document.getElementById('get-app-btn');
    if (!btn) return;

    ensureDialogStyles();
    const dialog = createDialog();

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!dialog.open) {
        dialog.showModal();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGetApp);
  } else {
    initGetApp();
  }
})();
