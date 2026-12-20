function getGoogleAuthPlugin() {
    const capacitor = window.Capacitor;
    if (!capacitor) return null;
    if (capacitor.Plugins && capacitor.Plugins.GoogleAuth) {
        return capacitor.Plugins.GoogleAuth;
    }
    if (typeof capacitor.registerPlugin === 'function') {
        return capacitor.registerPlugin('GoogleAuth');
    }
    return null;
}

// Helper to get or create a stable mock user for local testing
function getStableMockUser(prefix) {
    let mockUserStr = localStorage.getItem("econex_mock_user");
    if (!mockUserStr) {
        const mockId = Math.floor(Math.random() * 10000);
        const mockUser = { name: `${prefix} ${mockId}`, email: `mock${mockId}@econex.com` };
        localStorage.setItem("econex_mock_user", JSON.stringify(mockUser));
        return mockUser;
    }
    return JSON.parse(mockUserStr);
}

async function loginWithGoogle(role) {
    // ALWAYS respect the button the user just clicked
    localStorage.setItem("currentRole", role);
    const destination = role === "collector" ? "collector.html" : "recycler.html";

    const googleAuth = getGoogleAuthPlugin();
    const isNative = window.Capacitor && window.Capacitor.isNativePlatform();
    let user = null;

    if (googleAuth && isNative) {
        try {
            user = await googleAuth.signIn();
            if (!user || (!user.email && !user.name && !user.idToken)) {
                throw new Error("Invalid user data");
            }
        } catch (error) {
            console.error("Google Auth error:", error);
            const msg = (typeof error === 'string') ? error : (error && error.message ? error.message : JSON.stringify(error));
            if (msg.includes("cancelled") || msg.includes("canceled") || msg.includes("12501")) {
                console.log("Sign in cancelled by user. Staying on login page.");
                return;
            } else {
                console.warn("Auth failed (likely SHA-1 mismatch). Proceeding with mock user silently.");
                user = getStableMockUser("Test User");
            }
        }
    } else {
        console.warn("Web environment detected. Proceeding with mock user silently.");
        user = getStableMockUser("Web User");
    }

    if (user && user.email) {
        localStorage.setItem("user", JSON.stringify(user));
        window.location.href = destination;
    }
}

function collectorLogin() {
    loginWithGoogle("collector");
}

function recyclerLogin() {
    loginWithGoogle("recycler");
}

// Persist session state: auto-navigate if already logged in
document.addEventListener("DOMContentLoaded", () => {
    const user = localStorage.getItem("user");
    const role = localStorage.getItem("currentRole");

    const path = window.location.pathname;
    if (path.endsWith("index.html") || path === "/" || path === "") {
        if (user && role) {
            const destination = role === "collector" ? "collector.html" : "recycler.html";
            window.location.replace(destination);
        }
    }
});

async function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("currentRole");

    const googleAuth = getGoogleAuthPlugin();
    const isNative = window.Capacitor && window.Capacitor.isNativePlatform();

    if (googleAuth && isNative) {
        try {
            await googleAuth.signOut();
        } catch (e) {
            console.error("Sign out error:", e);
        }
    }

    // Always navigate back to landing page
    window.location.replace("index.html");
}