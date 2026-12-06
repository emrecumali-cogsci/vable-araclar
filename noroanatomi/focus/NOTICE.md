# FOCUS atlasından türetilmiş 3D modeller / 3D models derived from the FOCUS atlas

`focus-yapilar.js`, FOCUS atlasından türetilmiştir ve **MGB Open Access License 1.0** kapsamındadır (bkz. `LICENSE.md`). Yalnızca ticari olmayan, gelir getirmeyen akademik kullanım içindir. Bu klasördeki veri, deponun geri kalanındaki MIT (kod) ve CC BY 4.0 (içerik) lisanslarının **dışındadır**.

`focus-yapilar.js` is derived from the FOCUS atlas and is licensed under the **MGB Open Access License 1.0** (see `LICENSE.md`): non-commercial, non-revenue-generating academic use only. This folder is **excluded** from the MIT (code) and CC BY 4.0 (content) licences that cover the rest of the repository.

## Kaynak / Source

- Friedrich H, Sahin IA, Alho EJL, …, Edlow BL, Neudorfer C, Horn A. *A precise atlas of the human subcortex.* **Neuron** (2026). https://www.cell.com/neuron/fulltext/S0896-6273(26)00854-8
- FOCUS atlas: https://www.focusatlas.org (FOCUS Atlas paketi, Lead-DBS biçimi / FOCUS Atlas package, Lead-DBS format)
- Lisans sahibi / Licensor: Mass General Brigham Incorporated

## Yapılan değişiklikler / Modifications

- Seçilen yapılar / selected structures (sol ve sağ / left and right): SN, RN, STN, GPe, GPi, MB, LGN, MGN, VPL, VPM, VLa, VLP, PuM/PuL, DN, OT; orta hat / midline: fx.
- 0,1 mm maskeler yumuşatıldı, 2–3 kat alt örneklendi, marching cubes ile yüzeye çevrildi ve sadeleştirildi (fast-simplification). / 0.1 mm masks were smoothed, downsampled 2–3×, surfaced with marching cubes and decimated.
- Lif yolları / tracts: BA04_ic, BA06_ic, BA123_vpl, medl, fx_precomm, fx_postcomm, Mtt, mfb_vta_to_nac, dDRTT_VL_cau, put_to_sn_ros, st_cmAmyg_to_hypothal — her yoldan en çok 22 lif rastgele seçildi ve 8–36 noktaya yeniden örneklendi. / up to 22 randomly sampled streamlines per tract, resampled to 8–36 points.
- Koordinatlar MNI152NLin2009bAsym (mm) uzayında korunmuştur; değerler int16 olarak mm×100 biçiminde saklanır. / Coordinates kept in MNI152NLin2009bAsym mm, stored as int16 (mm×100).
- Üretim betiği / build script: `olustur.py`.

Bu modeller yalnızca eğitim amaçlı görselleştirme içindir; analiz için tam atlası kullanın. / For educational visualisation only; use the full atlas for analysis.

Lisansın 4. maddesi gereği bu değişikliklerin bir kopyası lisans sahibine iletilir. / Under Section 4 of the licence, a copy of these modifications is delivered to the Licensor.
