export default interface INbuRate {
    r030: number,
    txt: string,
    rate: number,
    cc: string,
    exchangedate: string,
    special: string|null,
}
/*
{
    "r030": 12,
    "txt": "Алжирський динар",
    "rate": 0.3321,
    "cc": "DZD",
    "exchangedate": "19.03.2026",
    "special": null
  },
  {
    "r030": 36,
    "txt": "Австралійський долар",
    "rate": 31.0037,
    "cc": "AUD",
    "exchangedate": "19.03.2026",
    "special": null
  },
*/