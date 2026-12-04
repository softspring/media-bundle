/**
 * Returns the Bootstrap instance of the page.
 *
 * Some admin layouts already load Bootstrap and expose it as window.bootstrap (for example the Sylius 2 admin).
 * A second Bootstrap copy registers its data API handlers again: modals open twice or keep their backdrop.
 * Without window.bootstrap, the CMS loads its own copy once and exposes it for the other scripts.
 *
 * @returns {Promise<object>}
 */
export function getBootstrap() {
    if (window.bootstrap) {
        return Promise.resolve(window.bootstrap);
    }

    window.sfsBootstrapPromise ??= import('bootstrap').then((bootstrap) => {
        window.bootstrap ??= bootstrap;

        return window.bootstrap;
    });

    return window.sfsBootstrapPromise;
}
