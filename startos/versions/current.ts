import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.15.4:2',
  releaseNotes: {
    en_US:
      'Snowflake stops without waiting for a running health check to finish.',
    es_ES:
      'Snowflake se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Snowflake wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Snowflake zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Snowflake s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
