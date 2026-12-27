/* Draait het spel als iPhone-app (Capacitor) of als gewone website?
   Er is geen bundler, dus we importeren @capacitor/core niet: de app zet window.Capacitor
   (met de geïnstalleerde plugins) zelf in de pagina. Op de website bestaat dat niet. */
export function isNativeApp() {
  return window.Capacitor?.isNativePlatform?.() === true;
}

/* Een geïnstalleerde Capacitor-plugin, bijvoorbeeld "Haptics"; null op de website */
export function nativePlugin(name) {
  return (isNativeApp() && window.Capacitor.Plugins?.[name]) || null;
}
