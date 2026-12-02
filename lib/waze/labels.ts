import type { SeverityLevel, Trend } from "@/lib/waze/types";

const CAUSE_LABELS: Record<string, string> = {
  ACCIDENT: "Acidente",
  JAM: "Congestionamento",
  WEATHERHAZARD: "Clima",
  MISC: "Outros",
  CONSTRUCTION: "Obras",
  ROAD_CLOSED: "Via fechada",
  HAZARD: "Perigo na via",
};

const CAUSE_DETAIL_LABELS: Record<string, string> = {
  ACCIDENT_MINOR: "Acidente menor",
  ACCIDENT_MAJOR: "Acidente grave",
  ACCIDENT_NO_SUBTYPE: "Acidente",
  JAM_MODERATE_TRAFFIC: "Tráfego moderado",
  JAM_HEAVY_TRAFFIC: "Tráfego intenso",
  JAM_STAND_STILL_TRAFFIC: "Parado",
  JAM_LIGHT_TRAFFIC: "Tráfego leve",
  JAM_NO_SUBTYPE: "Congestionamento",
  HAZARD_ON_ROAD: "Perigo na pista",
  HAZARD_ON_SHOULDER: "Perigo no acostamento",
  HAZARD_WEATHER: "Condição climática",
  HAZARD_ON_ROAD_OBJECT: "Objeto na pista",
  HAZARD_ON_ROAD_POT_HOLE: "Buraco na pista",
  HAZARD_ON_ROAD_ROAD_KILL: "Animal atropelado",
  HAZARD_ON_SHOULDER_CAR_STOPPED: "Carro parado no acostamento",
  HAZARD_ON_SHOULDER_ANIMALS: "Animais no acostamento",
  HAZARD_ON_SHOULDER_MISSING_SIGN: "Placa faltando",
  HAZARD_WEATHER_FOG: "Nevoeiro",
  HAZARD_WEATHER_HAIL: "Granizo",
  HAZARD_WEATHER_HEAVY_RAIN: "Chuva intensa",
  HAZARD_WEATHER_HEAVY_SNOW: "Neve intensa",
  HAZARD_WEATHER_FLOOD: "Alagamento",
  HAZARD_WEATHER_MONSOON: "Chuva de monção",
  HAZARD_WEATHER_TORNADO: "Tornado",
  HAZARD_WEATHER_HEAT_WAVE: "Onda de calor",
  HAZARD_WEATHER_HURRICANE: "Furacão",
  HAZARD_WEATHER_FREEZING_RAIN: "Chuva congelante",
  HAZARD_ON_ROAD_LANE_CLOSED: "Faixa fechada",
  HAZARD_ON_ROAD_OIL: "Óleo na pista",
  HAZARD_ON_ROAD_ICE: "Gelo na pista",
  HAZARD_ON_ROAD_CONSTRUCTION: "Obras na pista",
  HAZARD_ON_ROAD_CAR_STOPPED: "Carro parado na pista",
  HAZARD_ON_ROAD_TRAFFIC_LIGHT_FAULT: "Semáforo com defeito",
  HAZARD_NO_SUBTYPE: "Perigo na via",
  MISC_NO_SUBTYPE: "Outros",
  CONSTRUCTION_NO_SUBTYPE: "Obras",
  ROAD_CLOSED_HAZARD: "Via fechada por perigo",
  ROAD_CLOSED_CONSTRUCTION: "Via fechada por obra",
  ROAD_CLOSED_EVENT: "Via fechada por evento",
  ROAD_CLOSED_NO_SUBTYPE: "Via fechada",
};

const SEVERITY_LABELS: Record<SeverityLevel, string> = {
  0: "Sem trânsito",
  1: "Livre",
  2: "Leve",
  3: "Moderado",
  4: "Intenso",
  5: "Parado",
};

const TREND_LABELS: Record<Trend, string> = {
  [-1]: "Melhorando",
  0: "Estável",
  1: "Piorando",
};

export function getCauseLabel(type?: string): string | undefined {
  if (!type) return undefined;
  return CAUSE_LABELS[type] ?? "Ocorrência";
}

export function getCauseDetail(subtype?: string): string | undefined {
  if (!subtype) return undefined;
  return CAUSE_DETAIL_LABELS[subtype];
}

export function getSeverityLabel(severity: SeverityLevel): string {
  return SEVERITY_LABELS[severity];
}

export function getTrendLabel(trend: Trend): string {
  return TREND_LABELS[trend];
}

export const SEVERITY_LEVELS: SeverityLevel[] = [5, 4, 3, 2, 1, 0];
