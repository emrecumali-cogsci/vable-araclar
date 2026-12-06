# V-Able Web Araçları / V-Able Web Tools

V-Able Bilişsel Bilimler Laboratuvarı'nın (Recep Tayyip Erdoğan Üniversitesi, Eğitim Fakültesi) etkileşimli eğitim ve araştırma araçları. Laboratuvar Yürütücüsü: Dr. Emre Cumalı. Site: https://vable.erdogan.edu.tr

Interactive learning and research tools of the V-Able Cognitive Science Lab (Recep Tayyip Erdoğan University, Faculty of Education).

| Araç / Tool | Adres / URL |
|---|---|
| EEG Atlası / EEG Atlas | https://emrecumali-cogsci.github.io/vable-araclar/eeg-egitim/ |
| Göz Takibi Atlası / Eye-Tracking Atlas | https://emrecumali-cogsci.github.io/vable-araclar/goz-takibi/ |
| Pilot EEG Kaydı / Pilot EEG Recording | https://emrecumali-cogsci.github.io/vable-araclar/eeg-pilot/ |
| Örneklem Büyüklüğü Hesaplayıcı / Sample Size Calculator | https://emrecumali-cogsci.github.io/vable-araclar/orneklem/ |
| Tek Denekli Araştırma Analiz Aracı / Single-Case Design Analyzer | https://emrecumali-cogsci.github.io/vable-araclar/tek-denekli/ |
| LSL Yöntem Merkezi / LSL Methods Hub | https://emrecumali-cogsci.github.io/vable-araclar/lsl/ |
| Fonksiyonel Nöroanatomi / Functional Neuroanatomy | https://emrecumali-cogsci.github.io/vable-araclar/noroanatomi/ |

## Nasıl atıf yapılır / How to cite

Cumalı, E. (2026). *V-Able Web Araçları* (Sürüm 1.0.0) [Yazılım]. V-Able Bilişsel Bilimler Laboratuvarı, Recep Tayyip Erdoğan Üniversitesi. https://doi.org/10.5281/zenodo.24041804

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24041804.svg)](https://doi.org/10.5281/zenodo.24041804)

## Lisans / License

- **Kod / Code:** MIT (bkz. / see `LICENSE`).
- **İçerik / Content** (metinler, görseller, eğitim materyali / texts, figures, learning material): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Üçüncü taraf bileşenler / Third-party components:** Bu bileşenler kendi lisanslarıyla dağıtılır / are distributed under their own licences.
  - three.js: MIT.
  - Tek denekli analiz / single-case analysis: yöntemler SingleCaseES ve scdhlm/lmeInfo (GPL-3) R paketleriyle aynıdır, JavaScript'te yeniden yazılmıştır / methods follow these R packages, re-implemented in JavaScript; doğrulama / validation: `tek-denekli/dogrulama/`.
  - Beyin yüzeyleri ve atlas etiketleri / brain surfaces and atlas labels: FreeSurfer fsaverage5 ve Desikan-Killiany atlası, ENIGMA Toolbox üzerinden / via the ENIGMA Toolbox (BSD-3).
  - Fonksiyonel Nöroanatomi görselleri / images: `noroanatomi/img/` içindeki preparat görselleri yapay zekâ ile üretilmiş illüstrasyonlardır, gerçek doku fotoğrafı değildir / are AI-generated illustrations, not photographs of real tissue. Gerçek preparat fotoğrafları / real specimen photographs: John A. Beal, PhD, LSU Health Sciences Center Shreveport (CC BY 2.5), Wikimedia Commons'tan bağlantıyla yüklenir / loaded by link from Wikimedia Commons.
  - FOCUS: `noroanatomi/focus/` klasöründeki 3D derin yapılar FOCUS atlasından türetilmiştir (Friedrich ve ark., 2026, *Neuron*; https://www.focusatlas.org) ve **MGB Open Access License 1.0** kapsamındadır (ticari olmayan akademik kullanım). Bu klasör MIT ve CC BY 4.0 lisanslarının dışındadır; bkz. `noroanatomi/focus/NOTICE.md`. / 3D deep structures in `noroanatomi/focus/` are derived from the FOCUS atlas under the MGB Open Access License 1.0 and are excluded from the MIT and CC BY 4.0 licences.
  - Yazı tipleri / fonts: Unbounded, Instrument Sans, JetBrains Mono (SIL OFL 1.1).
- **Kayıt verileri / Recording data:** Pilot EEG ve göz takibi örnek kayıtları laboratuvarda alınmış deneme kayıtlarıdır; hiçbir araştırma çalışmasına ait değildir ve yalnızca eğitim amaçlı gösterilir. / The pilot EEG and eye-tracking samples are test recordings made in the lab; they belong to no research study and are shown for educational purposes only.

Araçlar eğitim ve araştırma amaçlıdır; tanı aracı değildir. / The tools are for education and research; they are not diagnostic instruments.
