import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

let currentUtterance = null;

function speakWeb(text, options = {}) {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      reject(new Error('Este dispositivo no ofrece síntesis de voz. Instala o activa un motor de texto a voz en los ajustes de Android.'));
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = options.lang || 'de-DE';
    utterance.rate = Math.min(1.2, Math.max(0.65, Number(options.rate) || 0.9));
    utterance.pitch = 1;
    utterance.volume = 1;
    const voices = window.speechSynthesis.getVoices() || [];
    const germanVoice = voices.find(voice => /^de(-|_|$)/i.test(voice.lang));
    if (germanVoice) utterance.voice = germanVoice;
    utterance.onend = () => resolve();
    utterance.onerror = event => reject(new Error(event.error || 'No se pudo reproducir la pronunciación.'));
    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  });
}

export const DeSanTTS = {
  async speak(options = {}) {
    const text = String(options.text || '').trim();
    if (!text) return;
    const settings = {
      text,
      lang: options.lang || 'de-DE',
      rate: Math.min(1.2, Math.max(0.65, Number(options.rate) || 0.9)),
      pitch: 1,
      volume: 1,
      queueStrategy: 0
    };
    if (Capacitor.isNativePlatform()) {
      try {
        const support = await TextToSpeech.isLanguageSupported({ lang: settings.lang });
        if (!support.supported) {
          await TextToSpeech.openInstall();
          const retry = await TextToSpeech.isLanguageSupported({ lang: settings.lang });
          if (!retry.supported) {
            throw new Error('Falta instalar la voz alemana. Android abrirá la instalación de datos de voz; selecciona alemán (Alemania) y vuelve a intentarlo.');
          }
        }
        await TextToSpeech.speak(settings);
        return;
      } catch (error) {
        if (!('speechSynthesis' in window)) throw error;
      }
    }
    await speakWeb(text, settings);
  },
  async stop() {
    if (Capacitor.isNativePlatform()) {
      try { await TextToSpeech.stop(); } catch (_) {}
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    currentUtterance = null;
  },
  async getGermanVoices() {
    if (Capacitor.isNativePlatform()) {
      try {
        const result = await TextToSpeech.getSupportedVoices();
        return (result.voices || []).filter(voice => /^de(-|_|$)/i.test(voice.lang));
      } catch (_) {}
    }
    return ('speechSynthesis' in window ? window.speechSynthesis.getVoices() : [])
      .filter(voice => /^de(-|_|$)/i.test(voice.lang));
  }
};

window.DeSanTTS = DeSanTTS;
