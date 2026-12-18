import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.15.5:0',
  releaseNotes: {
    en_US:
      'Updated Snowflake to 2.15.5. Includes security fixes in the WebRTC (pion/dtls) and golang.org/x/net dependencies. Full notes: https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/v2.15.5/ChangeLog',
    es_ES:
      'Snowflake actualizado a 2.15.5. Incluye correcciones de seguridad en las dependencias WebRTC (pion/dtls) y golang.org/x/net. Notas completas: https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/v2.15.5/ChangeLog',
    de_DE:
      'Snowflake auf 2.15.5 aktualisiert. Enthält Sicherheitskorrekturen in den Abhängigkeiten WebRTC (pion/dtls) und golang.org/x/net. Vollständige Hinweise: https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/v2.15.5/ChangeLog',
    pl_PL:
      'Zaktualizowano Snowflake do 2.15.5. Zawiera poprawki bezpieczeństwa w zależnościach WebRTC (pion/dtls) i golang.org/x/net. Pełne informacje: https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/v2.15.5/ChangeLog',
    fr_FR:
      'Snowflake mis à jour vers 2.15.5. Inclut des correctifs de sécurité dans les dépendances WebRTC (pion/dtls) et golang.org/x/net. Notes complètes : https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/snowflake/-/blob/v2.15.5/ChangeLog',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
