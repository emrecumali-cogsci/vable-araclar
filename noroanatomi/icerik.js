/* Fonksiyonel Nöroanatomi · içerik / content (CC BY 4.0, V-Able Bilişsel Bilimler Laboratuvarı)
 * Her metin [TR, EN]. Hotspot ve harita koordinatları görselin genişlik/yüksekliğine göre yüzdedir (0–100).
 * Every string is [TR, EN]. Hotspot and map coordinates are percentages of image width/height (0–100). */
window.NA = (() => {

/* ---------- işlev sistemleri / functional systems ---------- */
const SYS = {
  motor:  {c:"#ff6b98", n:["Motor","Motor"]},
  duyu:   {c:"#ffc24a", n:["Somatosensoriyel","Somatosensory"]},
  gorme:  {c:"#4ea3ff", n:["Görme","Vision"]},
  dil:    {c:"#a98bff", n:["İşitme ve dil","Hearing and language"]},
  dikkat: {c:"#3fd6c9", n:["Dikkat ve yürütücü işlev","Attention and executive"]},
  limbik: {c:"#ff8f5a", n:["Bellek ve limbik","Memory and limbic"]},
  bg:     {c:"#5fd98d", n:["Bazal ganglion ve beyincik","Basal ganglia and cerebellum"]}
};

/* ---------- görseller / images ----------
 * ai: yapay zekâ ile üretilmiş preparat illüstrasyonu. real: açık lisanslı gerçek fotoğraf (Wikimedia Commons, bağlantıyla yüklenir). */
const BEAL = ["John A. Beal, PhD · LSU Health Sciences Center Shreveport · CC BY 2.5 · Wikimedia Commons","John A. Beal, PhD · LSU Health Sciences Center Shreveport · CC BY 2.5 · Wikimedia Commons"];
const IMG = {
  "3d":    {kind:"3d", n:["3D model","3D model"]},
  yanal:   {kind:"ai", src:"img/yanal.jpg", ar:1448/1086, n:["Yandan","Lateral"], alt:["Sol yarıkürenin yandan görünümü, beyincik ve beyin sapıyla","Left hemisphere, lateral view, with cerebellum and brainstem"]},
  ustten:  {kind:"ai", src:"img/ustten.jpg", ar:1448/1086, n:["Üstten","Superior"], alt:["İki yarıkürenin üstten görünümü; ön taraf yukarıda","Both hemispheres from above; front at the top"]},
  sagital: {kind:"ai", src:"img/orta-sagital.jpg", ar:1448/1086, n:["Orta sagital","Midsagittal"], alt:["Orta hattan kesilmiş beyin: korpus kallozum, talamus, beyin sapı, beyincik","Brain cut at the midline: corpus callosum, thalamus, brainstem, cerebellum"]},
  koronal: {kind:"ai", src:"img/koronal.jpg", ar:1448/1086, n:["Koronal kesit","Coronal slice"], alt:["Talamus ve hipokampus düzeyinden koronal kesit","Coronal slice at the level of the thalamus and hippocampus"]},
  akmadde: {kind:"ai", src:"img/ak-madde.jpg", ar:1448/1086, n:["Ak madde","White matter"], alt:["Klingler tekniğiyle ak madde demetleri; ön taraf solda","Klingler-style white-matter dissection; front on the left"]},
  r_sag:   {kind:"real", src:"https://upload.wikimedia.org/wikipedia/commons/7/7c/Human_brain_left_dissected_midsagittal_view.JPG", page:"https://commons.wikimedia.org/wiki/File:Human_brain_left_dissected_midsagittal_view.JPG", ar:701/488, n:["Gerçek · orta sagital","Real · midsagittal"], alt:["Gerçek preparat: orta sagital kesit","Real specimen: midsagittal section"], credit:BEAL},
  r_kor:   {kind:"real", src:"https://upload.wikimedia.org/wikipedia/commons/1/1c/Human_brain_frontal_(coronal)_section.JPG", page:"https://commons.wikimedia.org/wiki/File:Human_brain_frontal_(coronal)_section.JPG", ar:1.43, n:["Gerçek · koronal","Real · coronal"], alt:["Gerçek preparat: koronal kesit","Real specimen: coronal section"], credit:BEAL},
  r_ust:   {kind:"real", src:"https://upload.wikimedia.org/wikipedia/commons/4/42/Human_brain_superior-lateral_view.JPG", page:"https://commons.wikimedia.org/wiki/File:Human_brain_superior-lateral_view.JPG", ar:490/334, n:["Gerçek · üst-yan","Real · superolateral"], alt:["Gerçek preparat: üst-yan görünüm","Real specimen: superolateral view"], credit:BEAL},
  r_alt:   {kind:"real", src:"https://upload.wikimedia.org/wikipedia/commons/9/9a/Human_brain_inferior-medial_view.JPG", page:"https://commons.wikimedia.org/wiki/File:Human_brain_inferior-medial_view.JPG", ar:702/491, n:["Gerçek · alt-iç","Real · inferomedial"], alt:["Gerçek preparat: alt-iç görünüm","Real specimen: inferomedial view"], credit:BEAL}
};

/* ---------- işlev haritası poligonları / function-map polygons (görsel başına) ---------- */
const mir = pts => pts.map(([x,y]) => [100-x,y]);
const MAP = {
  yanal: [
    ["dikkat", [[10,30],[18,15],[32,8],[40,6],[39,18],[37,31],[31,32],[20,37],[9,44]]],
    ["motor",  [[40,6],[49,5],[45,20],[42,31],[37,31],[39,18]]],
    ["dikkat", [[61,7],[74,11],[82,23],[79,30],[64,28],[57,22]]],
    ["limbik", [[9,45],[20,40],[24,47],[24,55],[15,57],[9,52]]],
    ["motor",  [[49,5],[55,5],[51,20],[48,36],[42,37],[42,31],[45,20]]],
    ["duyu",   [[55,5],[61,7],[57,22],[54,36],[48,36],[51,20]]],
    ["dil",    [[21,37],[31,32],[39,34],[40,40],[34,46],[24,46]]],
    ["dil",    [[57,23],[64,28],[79,30],[81,40],[72,46],[61,45],[55,38]]],
    ["dil",    [[33,47],[46,42],[60,39],[70,39],[71,43],[60,45],[46,49],[36,53]]],
    ["limbik", [[25,54],[33,51],[36,57],[32,66],[26,63]]],
    ["gorme",  [[36,57],[50,53],[70,51],[79,56],[71,62],[50,66],[38,66]]],
    ["gorme",  [[80,27],[88,32],[91,44],[90,56],[84,60],[79,55],[81,41]]],
    ["bg",     [[58,65],[68,61],[78,62],[83,68],[81,78],[71,85],[61,84],[57,75]]]
  ],
  ustten: [
    ["dikkat", [[37,20],[43,15],[49,14],[49,35],[30,43],[32,33]]], ["dikkat", mir([[37,20],[43,15],[49,14],[49,35],[30,43],[32,33]])],
    ["motor",  [[30,43],[49,35],[49,46],[28,52]]], ["motor", mir([[30,43],[49,35],[49,46],[28,52]])],
    ["duyu",   [[28,52],[49,46],[49,53],[27,59]]], ["duyu", mir([[28,52],[49,46],[49,53],[27,59]])],
    ["dikkat", [[27,59],[49,53],[49,74],[31,74]]], ["dikkat", mir([[27,59],[49,53],[49,74],[31,74]])],
    ["gorme",  [[31,75],[49,75],[49,87],[42,88],[34,82]]], ["gorme", mir([[31,75],[49,75],[49,87],[42,88],[34,82]])]
  ],
  sagital: [
    ["dikkat", [[8,31],[17,17],[31,10],[33,20],[22,29],[17,40],[7,46]]],
    ["motor",  [[31,10],[45,6],[46,17],[33,20]]],
    ["motor",  [[45,6],[52,5],[52,17],[46,17]]],
    ["duyu",   [[52,5],[58,6],[58,17],[52,17]]],
    ["dikkat", [[58,6],[71,11],[76,24],[72,33],[64,28],[58,17]]],
    ["limbik", [[22,30],[33,21],[46,18],[60,19],[70,26],[67,33],[60,28],[46,26],[33,28],[26,35],[25,45],[20,41]]],
    ["limbik", [[7,47],[17,41],[25,50],[28,58],[18,61],[8,56]]],
    ["limbik", [[37,48],[43,48],[44,55],[38,56]]],
    ["duyu",   [[42,37],[51,36],[55,42],[51,48],[43,47]]],
    ["gorme",  [[76,29],[86,28],[92,40],[90,51],[82,52],[74,46],[73,36]]],
    ["bg",     [[46,49],[53,48],[54,56],[47,57]]],
    ["bg",     [[58,52],[70,50],[82,54],[86,64],[84,78],[74,88],[62,86],[58,72]]]
  ],
  koronal: [
    ["dikkat", [[22,22],[35,13],[48,12],[48,30],[35,32],[22,34]]], ["dikkat", mir([[22,22],[35,13],[48,12],[48,30],[35,32],[22,34]])],
    ["limbik", [[42,31],[48,30],[48,37],[42,37]]], ["limbik", mir([[42,31],[48,30],[48,37],[42,37]])],
    ["limbik", [[19,50],[23,50],[24,64],[19,64]]], ["limbik", mir([[19,50],[23,50],[24,64],[19,64]])],
    ["limbik", [[30,72],[40,70],[43,78],[37,82],[30,78]]], ["limbik", mir([[30,72],[40,70],[43,78],[37,82],[30,78]])],
    ["bg",     [[38,42],[42,41],[43,48],[40,51],[38,48]]], ["bg", mir([[38,42],[42,41],[43,48],[40,51],[38,48]])],
    ["bg",     [[26,50],[33,49],[35,58],[33,65],[26,63]]], ["bg", mir([[26,50],[33,49],[35,58],[33,65],[26,63]])],
    ["motor",  [[34,46],[37,45],[40,52],[38,62],[35,62]]], ["motor", mir([[34,46],[37,45],[40,52],[38,62],[35,62]])],
    ["duyu",   [[40,51],[48,50],[48,66],[42,66],[39,58]]], ["duyu", mir([[40,51],[48,50],[48,66],[42,66],[39,58]])],
    ["dil",    [[14,62],[22,60],[22,69],[15,71]]], ["dil", mir([[14,62],[22,60],[22,69],[15,71]])]
  ],
  akmadde: [
    ["motor",  [[36,18],[70,22],[76,30],[62,42],[48,40],[40,30]]],
    ["dil",    [[24,40],[40,39],[55,41],[61,52],[56,63],[46,73],[38,73],[47,62],[53,52],[48,47],[35,46],[24,46]]],
    ["gorme",  [[42,66],[60,62],[80,62],[80,72],[60,76],[43,77]]],
    ["limbik", [[13,66],[26,65],[31,72],[27,79],[22,77],[24,72],[13,72]]]
  ]
};

/* ---------- yapılar / structures ----------
 * hs: görsel başına hotspot [x%, y%]. g3: 3D bağlantısı (reg: DK bölge no; sub: derin yapı; sch: şematik). */
const S = {
/* MOTOR */
precentral:{sys:"motor", n:["Birincil motor korteks (presentral girus)","Primary motor cortex (precentral gyrus)"],
  hs:{yanal:[46,19], ustten:[39,45], sagital:[49,10]}, g3:{reg:[24,17]},
  fn:["İstemli hareket komutlarını omuriliğe gönderir. Beden haritası (motor homunkulus) biçiminde düzenlenmiştir: el, yüz ve dil geniş yer kaplar. Sol yarıküre sağ bedeni, sağ yarıküre sol bedeni yönetir. Bacak bölgesi orta hatta, iç yüzdeki parasentral lobüldedir.","Sends voluntary movement commands to the spinal cord. It is laid out as a body map (motor homunculus): hand, face and tongue take up a large share. The left hemisphere controls the right body and vice versa. The leg area lies at the midline, in the paracentral lobule on the medial surface."],
  dmg:["Karşı taraf bedende güçsüzlük ya da felç (hemiparezi), ince el becerisinde kayıp, zamanla kas tonusunda artış (spastisite). Gelişen beyinde bu sistemin hasarı spastik serebral palsinin temelidir.","Weakness or paralysis of the opposite side of the body (hemiparesis), loss of fine hand skill and, over time, increased muscle tone (spasticity). Damage to this system in the developing brain underlies spastic cerebral palsy."],
  sp:["Serebral palsili öğrencide yazma ve ince motor görevler için kalın kavrama kalemleri, eğimli yazı tahtası, klavye ya da sesle yazma; ergoterapist ve fizyoterapistle ortak BEP hedefleri; yazılı sınavlarda ek süre ya da sözlü yanıt seçeneği.","For a student with cerebral palsy: thick-grip pencils, a slanted writing board, a keyboard or speech-to-text for written work; IEP goals shared with the occupational and physical therapist; extra time or an oral-response option in written exams."]},
premotor:{sys:"motor", n:["Premotor korteks ve ek motor alan (SMA)","Premotor cortex and supplementary motor area (SMA)"],
  hs:{yanal:[41,12], ustten:[45,39], sagital:[37,13]}, g3:{reg:[3]},
  fn:["Hareketi yapılmadan önce planlar ve sıralar; iki elin eşgüdümünü ve içten başlatılan hareketleri düzenler. SMA özellikle öğrenilmiş hareket dizilerinde etkindir.","Plans and sequences movement before it happens; coordinates the two hands and self-initiated actions. The SMA is especially active for learned movement sequences."],
  dmg:["Apraksi: kas gücü yerinde olduğu hâlde istemli, sıralı hareketleri (ör. diş fırçalama taklidi) yapamama; hareketi başlatmada güçlük; SMA hasarında konuşma başlatmada azalma.","Apraxia: inability to carry out voluntary, sequenced movements (e.g. pantomiming tooth-brushing) despite normal strength; difficulty starting movement; reduced speech initiation after SMA damage."],
  sp:["Gelişimsel koordinasyon bozukluğu (dispraksi) olan öğrencide görev analizi yapın: beceriyi küçük adımlara bölün, adımları resimli sıralama kartlarıyla verin, aynı sırayla bol tekrar ederek otomatikleşmesini sağlayın.","For a student with developmental coordination disorder (dyspraxia), use task analysis: break the skill into small steps, show the steps on picture sequence cards and repeat them in the same order until they become automatic."]},
corticospinal:{sys:"motor", n:["Kortikospinal yol (korona radiata ve iç kapsül)","Corticospinal tract (corona radiata and internal capsule)"],
  hs:{akmadde:[52,26], koronal:[35.5,53]}, g3:null,
  fn:["Motor korteksten omuriliğe inen akson demetidir. Korona radiatada yelpaze gibi açılır, iç kapsülde dar bir alandan geçer ve medullanın alt ucunda karşı tarafa çaprazlaşır.","The bundle of axons descending from motor cortex to the spinal cord. It fans out as the corona radiata, squeezes through the internal capsule and crosses to the other side at the lower end of the medulla."],
  dmg:["İç kapsüldeki küçük bir inme bile karşı tarafta geniş felç yapabilir. Prematüre bebeklerde ventrikül çevresindeki ak madde hasarı (periventriküler lökomalazi) özellikle bacak liflerini etkiler ve spastik diplejiye yol açar.","Even a small stroke in the internal capsule can paralyse much of the opposite side. In preterm infants, damage to the white matter around the ventricles (periventricular leukomalacia) mainly hits the leg fibres and leads to spastic diplegia."],
  sp:["Prematüre doğum öyküsü ve spastik diplejisi olan öğrenci için doğru oturma ve konumlandırma (ayak desteği, uygun masa yüksekliği), sınıfta erişilebilir geçiş yolları ve programa yerleştirilmiş hareket araları.","For a student born preterm with spastic diplegia: correct seating and positioning (foot support, suitable desk height), accessible routes through the classroom and movement breaks built into the timetable."]},
brainstem:{sys:"motor", n:["Beyin sapı (pons ve medulla)","Brainstem (pons and medulla)"],
  hs:{yanal:[51,73], sagital:[50,72]}, g3:{sch:"stem"},
  fn:["Korteks ile omurilik arasındaki tüm yolların geçtiği köprüdür. Solunum, kalp ritmi, yutma ve uyanıklık gibi yaşamsal işlevleri yönetir; yüz, dil ve yutak kaslarını yöneten kraniyal sinir çekirdeklerini barındırır.","The bridge every pathway between cortex and spinal cord passes through. It runs vital functions such as breathing, heart rhythm, swallowing and arousal, and houses the cranial nerve nuclei for the face, tongue and throat."],
  dmg:["Konuşmanın motor bozukluğu (dizartri), yutma güçlüğü (disfaji), solunum sorunları, bilinç değişiklikleri; çaprazlanan yollar nedeniyle bir tarafta yüz, öbür tarafta beden etkilenebilir.","Motor speech disorder (dysarthria), swallowing difficulty (dysphagia), breathing problems and altered consciousness; because pathways cross here, the face may be affected on one side and the body on the other."],
  sp:["Dizartri ya da yutma güçlüğü olan öğrenci için dil ve konuşma terapistiyle iş birliği, alternatif ve destekleyici iletişim (AAC) araçları, beslenme sırasında güvenli oturma pozisyonu.","For a student with dysarthria or swallowing difficulty: work with the speech-language therapist, use augmentative and alternative communication (AAC) and ensure a safe seated position at mealtimes."]},

/* DUYUSAL */
postcentral:{sys:"duyu", n:["Birincil somatosensoriyel korteks (postsentral girus)","Primary somatosensory cortex (postcentral gyrus)"],
  hs:{yanal:[57,20], ustten:[38,55], sagital:[55,10]}, g3:{reg:[22]},
  fn:["Dokunma, basınç, titreşim, ağrı, sıcaklık ve eklem konumu bilgisini beden haritası düzeninde alır. Motor korteksin hemen arkasında, santral oluğun karşı kıyısındadır.","Receives touch, pressure, vibration, pain, temperature and joint-position signals laid out as a body map. It sits just behind motor cortex, on the far bank of the central sulcus."],
  dmg:["Karşı tarafta his kaybı, nesneyi dokunarak tanıyamama (astereognozi), iki noktayı ayırt etmede bozulma. Hareket de sakarlaşır, çünkü beyin hareketten geri bildirim alamaz.","Loss of sensation on the opposite side, inability to recognise objects by touch (astereognosis) and poorer two-point discrimination. Movement also becomes clumsy because the brain loses feedback from it."],
  sp:["Duyusal işleme farklılığı olan öğrencide (ör. otizm spektrum bozukluğu) dokunsal aşırı ya da düşük duyarlılığa göre materyal ve kıyafet seçimi. Görme yetersizliği olan öğrencide Braille okuma bu bölgenin el temsilini yoğun biçimde kullanır.","For a student with sensory processing differences (e.g. autism), choose materials and clothing to suit tactile over- or under-responsiveness. In a student with visual impairment, Braille reading makes heavy use of this area's hand representation."]},
thalamus:{sys:"duyu", n:["Talamus","Thalamus"],
  hs:{sagital:[46,42], koronal:[45,57]}, g3:{sub:"thalamus"},
  fn:["Koku dışındaki tüm duyuların kortekse ulaşmadan önce uğradığı aktarma ve süzgeç merkezidir. Bazal ganglion ve beyincikten gelen motor döngüleri de kortekse taşır; uyku ve dikkat ritimlerine katılır.","The relay and filter that every sense except smell passes through on its way to cortex. It also carries motor loops from the basal ganglia and cerebellum back to cortex and takes part in sleep and attention rhythms."],
  dmg:["Talamik inmede karşı tarafta his kaybı ve sonradan gelişebilen yanıcı ağrı (talamik ağrı sendromu); uyanıklık ve dikkat bozuklukları; bazı çekirdeklerinin hasarında bellek sorunları.","A thalamic stroke causes loss of sensation on the opposite side, sometimes followed by burning pain (thalamic pain syndrome), as well as problems with arousal and attention; damage to some nuclei causes memory problems."],
  sp:["Duyusal girdiyi süzmekte zorlanan öğrenci için gürültüyü azaltma (gürültü önleyici kulaklık, sessiz köşe), görsel kalabalığı azaltılmış sınıf düzeni ve planlı duyusal molalar.","For a student who struggles to filter sensory input: reduce noise (ear defenders, a quiet corner), declutter the classroom visually and schedule sensory breaks."]},
spl:{sys:"duyu", n:["Üst parietal lobül","Superior parietal lobule"],
  hs:{yanal:[66,12], ustten:[42,66]}, g3:{reg:[29]},
  fn:["Dokunma, eklem konumu ve görmeyi birleştirerek beden şemasını ve çevredeki uzamı temsil eder; uzanma ve kavramayı yönlendirir.","Combines touch, joint position and vision into a body schema and a map of surrounding space, and guides reaching and grasping."],
  dmg:["Görsel hedefe uzanırken yanılma (optik ataksi), beden şemasında bozulma; sağ parietal hasarda karşı yarı alanı ve bedeni fark etmeme (ihmal).","Misreaching for visual targets (optic ataxia) and a disturbed body schema; right parietal damage can cause neglect of the opposite half of space and body."],
  sp:["Sağ-sol karıştıran, yazıyı satırda hizalayamayan öğrenci için kılavuz çizgili ya da kabartmalı kâğıt, renk kodlu kenar işaretleri, somut manipülatiflerle uzamsal kavram öğretimi.","For a student who confuses left and right or cannot keep writing on the line: guide-line or raised-line paper, colour-coded margin markers and concrete manipulatives for spatial concepts."]},
insula:{sys:"duyu", n:["İnsula","Insula"],
  hs:{koronal:[21,57]}, g3:{reg:[35]},
  fn:["Lateral oluğun derininde saklıdır. Beden içinden gelen sinyalleri (interosepsiyon: kalp atışı, açlık, bulantı, mesane doluluğu) ve tadı algılar; duyguların bedensel hissini oluşturur.","Hidden deep in the lateral sulcus. It senses signals from inside the body (interoception: heartbeat, hunger, nausea, bladder fullness) and taste, and gives emotions their bodily feeling."],
  dmg:["İç beden sinyallerinin farkındalığında azalma, tat bozuklukları, duyguları tanımada güçlük; sol insula hasarı konuşma apraksisine katkı verebilir.","Reduced awareness of internal body signals, taste disturbance and difficulty recognising emotions; left insula damage can contribute to apraxia of speech."],
  sp:["Otizmli öğrencilerde açlık, susuzluk, yorgunluk ya da tuvalet ihtiyacını fark etmekte güçlük sık görülür. İnterosepsiyon farkındalığı etkinlikleri, resimli 'bedenim ne söylüyor' kartları ve düzenli tuvalet hatırlatmaları kullanılabilir.","Autistic students often find it hard to notice hunger, thirst, tiredness or the need for the toilet. Interoception-awareness activities, picture 'what is my body telling me' cards and regular toilet reminders can help."]},

/* GÖRME */
v1:{sys:"gorme", n:["Birincil görme korteksi (V1, kalkarin oluk)","Primary visual cortex (V1, calcarine sulcus)"],
  hs:{yanal:[89,47], ustten:[45,85], sagital:[85,43]}, g3:{reg:[21,5]},
  fn:["Gözden gelen bilgiyi talamusun lateral genikulat çekirdeği üzerinden alır; kenar, yön ve kontrastı çözümler. Her yarıküre görme alanının karşı yarısını işler. Çoğu oksipital lobun iç yüzünde, kalkarin oluğun kıyılarındadır.","Receives input from the eye via the thalamus (lateral geniculate nucleus) and analyses edges, orientation and contrast. Each hemisphere handles the opposite half of the visual field. Most of it lies on the medial surface of the occipital lobe, along the calcarine sulcus."],
  dmg:["Karşı yarı görme alanında kayıp (homonim hemianopi). İki taraflı ya da yaygın hasarda göz sağlam olduğu hâlde görme bozulur: serebral (kortikal) görme bozukluğu.","Loss of the opposite half of the visual field (homonymous hemianopia). With bilateral or widespread damage, vision is impaired even though the eyes are healthy: cerebral (cortical) visual impairment."],
  sp:["Serebral görme bozukluğu (CVI), gelişmiş ülkelerde çocukluk çağı görme yetersizliğinin en sık nedenlerindendir. Sade arka plan, yüksek kontrast, sayfada az öğe, tutarlı oturma yeri, ışık ve hareketli ipuçları; görme alanı kaybında materyali sağlam yarıya yerleştirme.","Cerebral visual impairment (CVI) is among the leading causes of childhood visual impairment in high-income countries. Use plain backgrounds, high contrast, few items per page, a consistent seat and light or movement cues; with a field loss, place materials in the intact half."]},
ventral:{sys:"gorme", n:["Ventral görsel yol: \"ne\" yolu (fusiform ve alt temporal)","Ventral visual stream: the \"what\" pathway (fusiform and inferior temporal)"],
  hs:{yanal:[50,60]}, g3:{reg:[7,9,13]},
  fn:["Nesneleri, yüzleri ve harfleri tanır. Sol fusiform girustaki görsel kelime biçim alanı, okuyan beyinde yazılı sözcükleri hızla tanımak için uzmanlaşır.","Recognises objects, faces and letters. In a reading brain, the visual word form area in the left fusiform gyrus specialises in recognising written words quickly."],
  dmg:["Nesne tanıma bozukluğu (görsel agnozi), yüz tanıma bozukluğu (prozopagnozi), saf aleksi (yazabildiği hâlde okuyamama).","Object agnosia, face blindness (prosopagnosia) and pure alexia (able to write but not read)."],
  sp:["Disleksili okuyucularda sol ventral okuma ağının daha az etkinleştiği bildirilmiştir; sistematik ses-harf (fonik) öğretimi ve akıcılık çalışmaları. Yüz tanıma güçlüğü olan öğrenci için isim etiketleri, ses ve kıyafet ipuçları.","Reduced activation of the left ventral reading network has been reported in dyslexic readers; use systematic phonics and fluency practice. For a student who struggles to recognise faces, use name tags and voice or clothing cues."]},
dorsal:{sys:"gorme", n:["Dorsal görsel yol: \"nerede/nasıl\" yolu (arka parietal)","Dorsal visual stream: the \"where/how\" pathway (posterior parietal)"],
  hs:{yanal:[74,25], ustten:[58,70]}, g3:{reg:[29,8]},
  fn:["Nesnenin nerede olduğunu, hareketini ve diğer nesnelerle uzamsal ilişkisini işler; görmeyle yönlendirilen el hareketlerini ve göz-el eşgüdümünü sağlar.","Processes where things are, how they move and how they relate in space, and guides vision-led hand movements and eye-hand coordination."],
  dmg:["Görsel hedefe uzanmada yanılma (optik ataksi), aynı anda birden fazla nesneyi algılayamama (simultanagnozi), hareket algısı bozukluğu.","Misreaching for visual targets (optic ataxia), inability to take in more than one object at a time (simultanagnosia) and impaired motion perception."],
  sp:["Prematüre doğan çocuklarda ve Williams sendromunda dorsal yol işlevleri sıklıkla zayıftır. Geometri, harita ve tahtadan kopyalama gibi görsel-uzamsal görevlerde kalabalığı azaltın, kopyalanacak metni masaya verin, adımları sözel olarak da anlatın.","Dorsal-stream functions are often weak in children born preterm and in Williams syndrome. In visuospatial tasks such as geometry, maps and copying from the board, reduce clutter, give a desk copy and describe the steps in words too."]},
optrad:{sys:"gorme", n:["Görsel ak madde yolları (optik radyasyon, ILF/IFOF)","Visual white-matter pathways (optic radiation, ILF/IFOF)"],
  hs:{akmadde:[68,68]}, g3:null,
  fn:["Optik radyasyon talamustan V1'e görsel bilgiyi taşır; alt uzunlamasına (ILF) ve alt fronto-oksipital (IFOF) demetler oksipital lobu temporal ve frontal loba bağlar.","The optic radiation carries visual input from the thalamus to V1; the inferior longitudinal (ILF) and inferior fronto-occipital (IFOF) fasciculi link the occipital lobe with the temporal and frontal lobes."],
  dmg:["Görme alanı kayıpları (temporal lobdaki Meyer halkasının hasarında karşı üst çeyrek kaybı); görsel bilginin tanıma alanlarına ulaşamaması.","Visual field loss (damage to Meyer's loop in the temporal lobe removes the opposite upper quadrant); visual input failing to reach recognition areas."],
  sp:["Periventriküler lökomalazili prematüre doğan çocuklarda bu lifler sık etkilenir ve CVI'ya yol açabilir; işlevsel görme değerlendirmesi isteyin ve materyali görme alanının sağlam bölümüne yerleştirin.","These fibres are often affected in preterm children with periventricular leukomalacia and can cause CVI; request a functional vision assessment and place materials in the intact part of the field."]},

/* İŞİTME VE DİL */
a1:{sys:"dil", n:["Birincil işitsel korteks (Heschl girusu, üst temporal)","Primary auditory cortex (Heschl's gyrus, superior temporal)"],
  hs:{yanal:[51,45], koronal:[17,65]}, g3:{reg:[34,30]},
  fn:["Kulaktan gelen sesi frekans haritası (tonotopi) düzeninde işler; konuşma seslerinin hızlı zaman ayrıntılarını çözümler. Heschl girusu lateral oluğun içinde, üst temporal girusun üst yüzündedir.","Processes sound as a frequency map (tonotopy) and resolves the fast timing details of speech. Heschl's gyrus lies inside the lateral sulcus, on the upper surface of the superior temporal gyrus."],
  dmg:["Tek taraflı hasar genellikle hafif kalır. İki taraflı hasarda kortikal sağırlık ya da saf sözcük sağırlığı (sesi duyup sözcüğü anlayamama) görülür.","One-sided damage is usually mild. Bilateral damage causes cortical deafness or pure word deafness (hearing sound but not understanding words)."],
  sp:["İşitsel işlemleme güçlüğü olan öğrenci için sınıf gürültüsünü azaltma, öğretmen mikrofonu (uzak mikrofon/FM sistemi), yönergeleri yazılı ya da görsel destekle verme. Koklear implantlı çocuklarda işitsel korteksin gelişimi için erken tanı ve erken müdahale belirleyicidir.","For a student with auditory processing difficulties: reduce classroom noise, use a remote-microphone (FM) system and back instructions up in writing or pictures. For children with cochlear implants, early diagnosis and early intervention are decisive for auditory-cortex development."]},
broca:{sys:"dil", n:["Broca alanı (sol alt frontal girus)","Broca's area (left inferior frontal gyrus)"],
  hs:{yanal:[30,40]}, g3:{reg:[18,20]},
  fn:["Konuşmanın üretimi ve planlanması, dilbilgisi işleme ve sözel çalışma belleği. Çoğu kişide sol yarıkürede baskındır.","Speech production and planning, grammatical processing and verbal working memory. It is left-dominant in most people."],
  dmg:["Broca afazisi: akıcı olmayan, çaba gerektiren, telgraf tarzı konuşma; anlama görece korunur. Konuşma apraksisi eşlik edebilir.","Broca's aphasia: non-fluent, effortful, telegraphic speech with relatively preserved comprehension, sometimes with apraxia of speech."],
  sp:["Gelişimsel dil bozukluğu ve çocukluk çağı konuşma apraksisinde dil ve konuşma terapistiyle ortak hedefler; cümle kalıpları, resimli anlatı destekleri, gerektiğinde AAC. Konuşmayı beklerken sabırlı olun ve cümleyi onun yerine tamamlamayın.","In developmental language disorder and childhood apraxia of speech, set goals with the speech-language therapist; use sentence frames, picture-supported narratives and AAC if needed. Wait patiently and do not finish the student's sentences."]},
wernicke:{sys:"dil", n:["Wernicke alanı (sol üst temporal girusun arka kısmı)","Wernicke's area (posterior left superior temporal gyrus)"],
  hs:{yanal:[65,43]}, g3:{reg:[1]},
  fn:["Konuşulan dili anlamada temel bölgedir; sözcüklerin ses biçimlerini anlamlarıyla eşler.","Central to understanding spoken language; it maps the sound forms of words onto their meanings."],
  dmg:["Wernicke afazisi: akıcı ama anlamı bozuk konuşma, sözcük karışmaları, anlamada ağır güçlük; kişi hatalarının çoğu zaman farkında değildir.","Wernicke's aphasia: fluent but meaningless speech, word substitutions and severe comprehension difficulty; the person is often unaware of the errors."],
  sp:["Dil anlama güçlüğü olan öğrenciye kısa ve tek adımlı yönergeler verin, yönergeyi kendi sözleriyle tekrar ettirerek anlamayı kontrol edin, görsel ipuçları ve resimli sözlük kullanın.","For a student with language-comprehension difficulties, give short one-step instructions, check understanding by asking them to say it back in their own words, and use visual cues and a picture dictionary."]},
arcuate:{sys:"dil", n:["Arkuat fasikül (dil demeti)","Arcuate fasciculus (language tract)"],
  hs:{akmadde:[56,52]}, g3:null,
  fn:["Frontal dil alanlarını (Broca) temporal ve parietal dil alanlarına bağlayan, lateral oluğun çevresinde kıvrılan ak madde demetidir. Duyulanı tekrar etmek ve fonolojik işlemleme için önemlidir.","A white-matter tract that arches around the lateral sulcus, linking frontal language areas (Broca) with temporal and parietal language areas. It matters for repeating what you hear and for phonological processing."],
  dmg:["İletim afazisi: anlama ve akıcılık görece iyi, ancak sözcük ve cümle tekrarı bozuk; ses hataları (fonemik parafazi).","Conduction aphasia: comprehension and fluency are relatively good, but repeating words and sentences is impaired, with sound errors (phonemic paraphasias)."],
  sp:["Disleksi ve gelişimsel dil bozukluğunda sol arkuat fasikülün mikro yapısında farklılıklar bildirilmiştir. Fonolojik farkındalık çalışmaları (heceleme, ses ayırma ve birleştirme, kafiye) okuma öncesi temel beceridir.","Differences in the microstructure of the left arcuate fasciculus have been reported in dyslexia and developmental language disorder. Phonological-awareness work (syllables, segmenting and blending sounds, rhyme) is a foundation for reading."]},
angular:{sys:"dil", n:["Açısal girus (angular gyrus)","Angular gyrus"],
  hs:{yanal:[77,39]}, g3:{reg:[8]},
  fn:["Görme, işitme ve dili bir araya getiren çok-duyulu bir kavşaktır: okuma, yazma, sözcük anlamı ve ezberlenmiş aritmetik olgular (çarpım tablosu).","A multisensory hub joining vision, hearing and language: reading, writing, word meaning and memorised arithmetic facts (times tables)."],
  dmg:["Gerstmann sendromu: yazma bozukluğu (agrafi), hesap bozukluğu (akalkuli), parmak tanıma bozukluğu, sağ-sol karışıklığı; okuma-yazma kaybı (aleksi ile agrafi).","Gerstmann syndrome: writing impairment (agraphia), calculation impairment (acalculia), finger agnosia and left-right confusion; loss of reading and writing (alexia with agraphia)."],
  sp:["Özgül öğrenme güçlüğünde (disleksi, diskalkuli) çok duyulu öğretim (görsel, işitsel, dokunsal kanalları birlikte kullanma), somuttan yarı somuta ve soyuta ilerleme, sayı doğrusu ve parmak sayma desteği.","For specific learning disabilities (dyslexia, dyscalculia): multisensory teaching that uses visual, auditory and tactile channels together, a concrete-to-representational-to-abstract sequence, number lines and finger-counting support."]},

/* DİKKAT */
dlpfc:{sys:"dikkat", n:["Dorsolateral prefrontal korteks","Dorsolateral prefrontal cortex"],
  hs:{yanal:[22,25], ustten:[37,27], koronal:[30,22]}, g3:{reg:[27]},
  fn:["Yürütücü işlevlerin merkezidir: bilgiyi zihinde tutma (çalışma belleği), plan yapma, dikkati sürdürme, kural değiştirme ve dikkat dağıtıcıları bastırma.","The hub of executive function: holding information in mind (working memory), planning, sustaining attention, switching rules and suppressing distractions."],
  dmg:["Planlama ve organizasyon güçlüğü, aynı tepkide takılma (perseverasyon), dikkatin kolay dağılması, soyut düşünmede güçlük.","Difficulty planning and organising, getting stuck on the same response (perseveration), distractibility and difficulty with abstract thinking."],
  sp:["DEHB'de fronto-striatal ağda gelişimsel farklılıklar gösterilmiştir. Görev listeleri, kontrol çizelgeleri, büyük işi küçük adımlara bölme, görsel zamanlayıcı, yönergeleri yazılı tutma ve çalışma belleği yükünü azaltma.","Developmental differences in the fronto-striatal network have been shown in ADHD. Use task lists, checklists, small steps, a visual timer, written instructions and a lighter working-memory load."]},
fef:{sys:"dikkat", n:["Frontal göz alanı","Frontal eye field"],
  hs:{yanal:[36,26], ustten:[34,38]}, g3:{reg:[3]},
  fn:["Gözü istemli olarak bir hedefe çevirir (sakkad) ve görsel dikkati uzayda bir yere yönlendirir; dorsal dikkat ağının parçasıdır.","Moves the eyes voluntarily to a target (saccades) and directs visual attention to a place in space; part of the dorsal attention network."],
  dmg:["Karşı tarafa istemli bakışta güçlük, gözün hasarlı tarafa kayması, istemli göz hareketlerinde yavaşlık.","Difficulty looking voluntarily to the opposite side, eyes drifting toward the damaged side, and slow voluntary eye movements."],
  sp:["Okurken satır atlayan ya da yerini kaybeden öğrenci için okuma penceresi ve satır cetveli. Göz takibi araştırmaları bu sistemin işleyişini davranış üzerinden izlemeyi sağlar (bkz. Göz Takibi Atlası).","For a student who skips lines or loses their place while reading, use a reading window or line ruler. Eye-tracking research lets us follow this system through behaviour (see the Eye-Tracking Atlas)."]},
ips:{sys:"dikkat", n:["İntraparietal oluk (dorsal dikkat ağı)","Intraparietal sulcus (dorsal attention network)"],
  hs:{yanal:[70,22], ustten:[40,64]}, g3:{reg:[29]},
  fn:["Dikkati hedefe ve göreve göre yukarıdan aşağı yönlendirir; sayıların büyüklüğünü temsil eder (sayı hissi).","Directs attention top-down according to goals and the task, and represents the size of numbers (number sense)."],
  dmg:["Uzamsal dikkatte bozulma, sayı büyüklüklerini karşılaştırmada ve tahmin etmede güçlük.","Impaired spatial attention and difficulty comparing and estimating quantities."],
  sp:["Diskalkulide IPS'nin daha az etkinleştiği bildirilmiştir. Sayı doğrusu oyunları, nokta kümelerini tahmin etme ve sayma, miktarları somut nesnelerle karşılaştırma.","Reduced IPS activation has been reported in dyscalculia. Use number-line games, estimating and counting dot sets, and comparing quantities with concrete objects."]},
tpj:{sys:"dikkat", n:["Temporoparyetal kavşak (ventral dikkat ağı)","Temporoparietal junction (ventral attention network)"],
  hs:{yanal:[72,37]}, g3:{reg:[31,8]},
  fn:["Beklenmedik ama önemli uyaranlara dikkati yeniden yönlendirir (sağda baskın). Başkalarının düşüncelerini ve inançlarını anlamada (zihin kuramı) da görev alır.","Reorients attention to unexpected but important stimuli (right-dominant). It also takes part in understanding other people's thoughts and beliefs (theory of mind)."],
  dmg:["Sağ hasarda uzamsal ihmal: sol yarı alanı ve bedeni fark etmeme. Zihin kuramı görevlerinde güçlük.","Right-sided damage causes spatial neglect: ignoring the left half of space and body. Difficulty with theory-of-mind tasks."],
  sp:["Otizmde sosyal dikkat ve zihin kuramı farklılıkları: sosyal öyküler, açık ve somut sosyal ipuçları, video model. İhmal varsa materyali önce sağlam tarafa yerleştirip sola doğru tarama eğitimi (kırmızı kenar çizgisi).","In autism, social attention and theory of mind differ: use social stories, explicit and concrete social cues and video modelling. With neglect, start materials on the intact side and train scanning to the left (red margin line)."]},
acc:{sys:"dikkat", n:["Ön singulat korteks","Anterior cingulate cortex"],
  hs:{sagital:[25,39]}, g3:{reg:[26,2]},
  fn:["Çatışmayı ve hataları izler, gereken çabayı ayarlar; dikkati duygu ve motivasyonla bağlar.","Monitors conflict and errors, adjusts how much effort is needed and links attention with emotion and motivation."],
  dmg:["Motivasyon ve başlatma eksikliği (apati, ağır durumda akinetik mutizm), hataları fark etmede azalma.","Lack of motivation and initiation (apathy; akinetic mutism in severe cases) and reduced error awareness."],
  sp:["Öz-izleme becerisi zayıf öğrenciye öz-değerlendirme kontrol listeleri, 'dur-düşün-yap' stratejisi ve anında, betimleyici, olumlu geri bildirim.","For a student with weak self-monitoring: self-assessment checklists, a 'stop-think-do' strategy and immediate, descriptive, positive feedback."]},

/* BELLEK VE LİMBİK */
hippocampus:{sys:"limbik", n:["Hipokampus","Hippocampus"],
  hs:{koronal:[37,77]}, g3:{sub:"hippocampus"},
  fn:["Yeni olayları ve bilgileri uzun süreli belleğe kaydeder (yeni epizodik ve anlamsal bellek); uzamsal haritalar oluşturur. Temporal lobun iç tarafında, yan ventrikülün alt boynuzunun tabanındadır.","Stores new events and facts in long-term memory (new episodic and semantic memory) and builds spatial maps. It lies on the inner side of the temporal lobe, in the floor of the lateral ventricle's temporal horn."],
  dmg:["Yeni anı oluşturamama (anterograd amnezi; H.M. vakası). Oksijensizlik, uzun süren nöbetler ve kronik strese duyarlıdır.","Inability to form new memories (anterograde amnesia; the case of H.M.). It is vulnerable to oxygen deprivation, prolonged seizures and chronic stress."],
  sp:["Aralıklı tekrar, geri çağırma pratiği (kısa düşük riskli sınavlar), yeni bilgiyi önceki bilgiyle ilişkilendirme. Epilepsisi olan öğrencide nöbet sonrası öğrenme kayıplarını izleyin ve tekrar fırsatı verin.","Use spaced repetition, retrieval practice (short low-stakes quizzes) and link new knowledge to what is already known. For a student with epilepsy, watch for learning lost after seizures and give extra review."]},
amygdala:{sys:"limbik", n:["Amigdala","Amygdala"],
  hs:{}, g3:{sub:"amygdala"},
  fn:["Tehdidi ve duygusal önemi algılar, korku öğrenmesini sağlar ve duygusal anıların daha güçlü kaydedilmesine yardım eder. Hipokampusun hemen önünde, temporal kutbun içindedir.","Detects threat and emotional significance, supports fear learning and helps emotional memories be stored more strongly. It sits just in front of the hippocampus, inside the temporal pole."],
  dmg:["Korkulu yüz ifadelerini tanımada bozulma (Urbach-Wiethe hastalığı), sosyal riskleri fark etmede güçlük.","Impaired recognition of fearful faces (Urbach-Wiethe disease) and difficulty spotting social risks."],
  sp:["Kaygı yükseldiğinde öğrenme düşer: öngörülebilir rutinler, güvenli ve sakin bir ortam, kaygı yönetimi stratejileri (nefes, sakinleşme köşesi). Otizmde duygusal tepkilerin düzenlenmesini destekleyin.","Learning drops as anxiety rises: keep routines predictable, the setting safe and calm, and teach anxiety-management strategies (breathing, a calm-down corner). Support emotional regulation in autistic students."]},
cingulate:{sys:"limbik", n:["Singulat girus","Cingulate gyrus"],
  hs:{sagital:[46,24], koronal:[45,34]}, g3:{reg:[23,10,2]},
  fn:["Korpus kallozumun üstünde kuşak gibi uzanır; limbik sistemi korteksle bağlar. Arka kısmı otobiyografik bellek ve iç düşüncelerle (varsayılan mod ağı) ilişkilidir.","Wraps like a belt above the corpus callosum and links the limbic system with cortex. Its posterior part is involved in autobiographical memory and inward thought (the default mode network)."],
  dmg:["Motivasyon, duygu düzenleme ve bellek güçlükleri. Arka singulat Alzheimer hastalığında erken etkilenen bölgeler arasındadır.","Problems with motivation, emotion regulation and memory. The posterior cingulate is among the regions affected early in Alzheimer's disease."],
  sp:["Duygu düzenleme becerilerinin açıkça öğretimi: duygu termometresi, duyguyu adlandırma, sakinleşme planı; kişisel deneyimlerle bağlantılı öğrenme etkinlikleri.","Teach emotion regulation explicitly: an emotion thermometer, naming feelings and a calm-down plan; link learning activities to personal experience."]},
fornix:{sys:"limbik", n:["Forniks","Fornix"],
  hs:{sagital:[39,42], koronal:[49.5,49]}, g3:null,
  fn:["Hipokampusun ana çıkış yoludur; bilgiyi memeli cisimlere ve hipotalamusa taşır. Bellek devresinin (Papez devresi) parçasıdır.","The main output tract of the hippocampus, carrying information to the mammillary bodies and hypothalamus. Part of the memory circuit (Papez circuit)."],
  dmg:["Yeni öğrenmede bozulma (anterograd amnezi); üçüncü ventrikül çevresindeki tümörler ve cerrahide etkilenebilir.","Impaired new learning (anterograde amnesia); it can be affected by tumours and surgery around the third ventricle."],
  sp:["Dış bellek destekleri: ajanda, görsel günlük program, kontrol listeleri, fotoğraflı adım kartları; önemli bilgiyi birden fazla kanaldan tekrar etme.","External memory aids: a planner, a visual daily schedule, checklists and photo step cards; repeat key information through more than one channel."]},
hypothalamus:{sys:"limbik", n:["Hipotalamus","Hypothalamus"],
  hs:{sagital:[40,53], koronal:[50,69]}, g3:null,
  fn:["Açlık, susuzluk, vücut sıcaklığı, uyku-uyanıklık ritmi ve stres yanıtını düzenler; hipofiz bezi aracılığıyla hormonları yönetir.","Regulates hunger, thirst, body temperature, the sleep-wake rhythm and the stress response, and controls hormones through the pituitary gland."],
  dmg:["Aşırı yeme ya da iştahsızlık, uyku bozuklukları, ısı düzensizliği, hormon sorunları. Prader-Willi sendromunda hipotalamik işlev bozukluğu doyma hissini bozar.","Overeating or loss of appetite, sleep disorders, temperature dysregulation and hormonal problems. In Prader-Willi syndrome, hypothalamic dysfunction disrupts the feeling of fullness."],
  sp:["Prader-Willi sendromunda yiyeceğe erişimin yapılandırılması ve öngörülebilir beslenme saatleri; uyku sorunu olan öğrencide aileyle iş birliği ve dikkat gerektiren işleri günün uygun saatine koyma.","In Prader-Willi syndrome, structure access to food and keep mealtimes predictable; for a student with sleep problems, work with the family and schedule demanding tasks at the best time of day."]},
ofc:{sys:"limbik", n:["Orbitofrontal ve ventromedial prefrontal korteks","Orbitofrontal and ventromedial prefrontal cortex"],
  hs:{yanal:[14,51], sagital:[15,52]}, g3:{reg:[14,12,19]},
  fn:["Ödülün değerini hesaplar, karar vermeyi yönlendirir, sosyal ve duygusal davranışı ve dürtü kontrolünü düzenler.","Computes the value of rewards, guides decision-making and regulates social and emotional behaviour and impulse control."],
  dmg:["Dürtüsellik, sosyal kurallara uymada güçlük, risk değerlendirmesinde bozulma, kişilik değişikliği (Phineas Gage vakası).","Impulsivity, difficulty following social rules, poor risk judgement and personality change (the case of Phineas Gage)."],
  sp:["Olumlu davranış desteği: kuralları açık ve olumlu ifade etme, sonuçları önceden konuşma, seçenek sunma, istenen davranışı hemen ve tutarlı biçimde pekiştirme.","Positive behaviour support: state rules clearly and positively, talk through consequences in advance, offer choices and reinforce desired behaviour immediately and consistently."]},
uncinate:{sys:"limbik", n:["Unsinat fasikül","Uncinate fasciculus"],
  hs:{akmadde:[24,72]}, g3:null,
  fn:["Kanca biçimli bu demet temporal kutbu ve amigdalayı orbitofrontal kortekse bağlar; duygusal bellek, sosyal değerlendirme ve özel isimlerin anlamla bağlanmasında rol oynar.","This hook-shaped tract links the temporal pole and amygdala with orbitofrontal cortex; it plays a role in emotional memory, social evaluation and attaching meaning to proper names."],
  dmg:["Sosyal-duygusal davranışta değişiklik, kişi ve yer isimlerini hatırlamada güçlük.","Changes in social-emotional behaviour and difficulty retrieving names of people and places."],
  sp:["Sosyal-duygusal öğrenme programları; duyguları adlandırma ve duyguyu durumla eşleştirme çalışmaları.","Social-emotional learning programmes; practice naming emotions and matching feelings to situations."]},

/* BAZAL GANGLİON VE BEYİNCİK */
caudate:{sys:"bg", n:["Kaudat çekirdek","Caudate nucleus"],
  hs:{koronal:[40.5,45.5]}, g3:{sub:"caudate"},
  fn:["Yan ventrikülün duvarında uzanan C biçimli çekirdektir. Prefrontal korteksle kurduğu döngülerle hedefe yönelik davranış, öğrenme ve bir işten diğerine geçiş için gereklidir.","A C-shaped nucleus running along the wall of the lateral ventricle. Through loops with prefrontal cortex it supports goal-directed behaviour, learning and switching from one task to another."],
  dmg:["Huntington hastalığında erken etkilenir. Bilişsel esneklikte azalma, takıntılı ve tekrarlayıcı davranışlar.","Affected early in Huntington's disease. Reduced cognitive flexibility and obsessive or repetitive behaviours."],
  sp:["DEHB ve Tourette sendromunda fronto-striatal devre farklılıkları vardır. Etkinlik geçişlerinden önce uyarı verin, görsel günlük program kullanın, rutin değişikliklerini önceden hazırlayın.","Fronto-striatal circuits differ in ADHD and Tourette syndrome. Warn before transitions, use a visual daily schedule and prepare students for changes in routine."]},
putamen_gp:{sys:"bg", n:["Putamen ve globus pallidus (lentiform çekirdek)","Putamen and globus pallidus (lentiform nucleus)"],
  hs:{koronal:[29.5,57]}, g3:{sub:["putamen","pallidum"]},
  fn:["İstenen hareketi seçip başlatır, istenmeyen hareketleri bastırır ve motor alışkanlıkları saklar; dopamin ile düzenlenir.","Selects and starts the wanted movement, suppresses unwanted ones and stores motor habits; regulated by dopamine."],
  dmg:["Distoni, kore ve diğer istemsiz hareketler. Doğum çevresi oksijensizliğe bağlı diskinetik serebral palsinin başlıca hasar bölgesidir.","Dystonia, chorea and other involuntary movements. The main site of damage in dyskinetic cerebral palsy caused by oxygen deprivation around birth."],
  sp:["Diskinetik serebral palsili öğrencide anahtar (switch), göz bakışı ya da baş hareketiyle erişim, gövdeyi destekleyen oturma, yorgunluğu gözeten program. Tourette'de tikler istemli değildir; cezalandırılmamalı, gerektiğinde mola izni verilmelidir.","For a student with dyskinetic cerebral palsy: switch, eye-gaze or head-movement access, supportive seating and a schedule that allows for fatigue. In Tourette syndrome tics are not voluntary: do not punish them and allow breaks when needed."]},
midbrain:{sys:"bg", n:["Orta beyin ve substantia nigra","Midbrain and substantia nigra"],
  hs:{sagital:[50,53]}, g3:{sch:"stem"},
  fn:["Substantia nigra bazal ganglionlara dopamin sağlar; yakınındaki ventral tegmental alan ödül ve motivasyon sistemini besler.","The substantia nigra supplies dopamine to the basal ganglia; the nearby ventral tegmental area feeds the reward and motivation system."],
  dmg:["Substantia nigradaki dopamin hücrelerinin kaybı Parkinson hastalığına (titreme, yavaşlık, katılık) yol açar.","Loss of dopamine cells in the substantia nigra causes Parkinson's disease (tremor, slowness, rigidity)."],
  sp:["Dopamin sistemi motivasyonla yakından ilişkilidir: DEHB'de ödüle duyarlılık farklıdır. Anında, sık ve öngörülebilir pekiştireçler; büyük ödülleri küçük ara hedeflere bölme.","The dopamine system is closely tied to motivation, and reward sensitivity differs in ADHD. Use immediate, frequent and predictable reinforcers and break big rewards into small milestones."]},
accumbens:{sys:"bg", n:["Nükleus akumbens (ventral striatum)","Nucleus accumbens (ventral striatum)"],
  hs:{}, g3:{sub:"accumbens"},
  fn:["Ödül beklentisi ve motivasyonun merkezidir; 'beklenenden iyi' sonuçlarda öğrenme sinyali üretir.","The hub of reward anticipation and motivation; it signals learning when outcomes are 'better than expected'."],
  dmg:["Motivasyonda azalma ve zevk alamama; bağımlılık süreçlerinde merkezi rol.","Reduced motivation and loss of pleasure; a central role in addiction."],
  sp:["Jeton (token) ekonomisi, seçim yapma fırsatı, öğrencinin ilgi alanlarını derse katma; yeni beceride başarıyı görünür kılma (ilerleme çizelgesi).","Token economies, opportunities to choose, bringing the student's interests into lessons and making progress visible (progress charts)."]},
cerebellum:{sys:"bg", n:["Beyincik (serebellum)","Cerebellum"],
  hs:{yanal:[70,75], sagital:[71,72]}, g3:{sch:"cerebellum"},
  fn:["Hareketin zamanlamasını ve hassas ayarını yapar, dengeyi korur ve motor öğrenmeyi sağlar. Ak maddesi kesitte ağaç dalları gibi görünür (arbor vitae). Dil ve bilişteki zamanlama süreçlerine de katılır.","Times and fine-tunes movement, keeps balance and supports motor learning. Its white matter looks like tree branches in section (arbor vitae). It also contributes to timing in language and cognition."],
  dmg:["Aynı taraf bedende eşgüdüm bozukluğu (ataksi), denge kaybı, hedefe yaklaşırken artan titreme (niyet tremoru), heceleri ayıran konuşma (ataksik dizartri); serebellar bilişsel-duygusal sendrom.","Incoordination on the same side of the body (ataxia), loss of balance, tremor that grows near the target (intention tremor), scanning speech (ataxic dysarthria) and cerebellar cognitive affective syndrome."],
  sp:["Ataksik serebral palsi ya da gelişimsel koordinasyon bozukluğu olan öğrenci için güvenli sınıf düzeni, beden eğitiminde uyarlamalar, ek pratik süresi. Disleksi için ileri sürülen beyincik ve otomatikleşme kuramı hâlâ tartışmalıdır.","For a student with ataxic cerebral palsy or developmental coordination disorder: a safe classroom layout, adapted physical education and extra practice time. The cerebellar automatisation theory of dyslexia remains contested."]}
};

/* ---------- dersler / lessons ---------- */
const L = [
 {id:"motor", sys:"motor", n:["Motor sistem","Motor system"], s:["precentral","premotor","corticospinal","brainstem"], view:"yanal", v3:"yan",
  lede:["Bir hareket, frontal lobun arka şeridinde planlanır, presentral girusta komuta dönüşür ve kortikospinal yolla omuriliğe iner. Bazal ganglionlar ve beyincik bu komutu sürekli ayarlar (7. ders).","A movement is planned at the back of the frontal lobe, turned into a command in the precentral gyrus and sent down the corticospinal tract. The basal ganglia and cerebellum fine-tune it all the time (lesson 7)."]},
 {id:"duyusal", sys:"duyu", n:["Duyusal sistem","Somatosensory system"], s:["postcentral","thalamus","spl","insula"], view:"yanal", v3:"yan",
  lede:["Dokunma ve beden duyuları talamustan geçerek santral oluğun hemen arkasındaki postsentral girusa ulaşır; parietal lob bunları görmeyle birleştirir, insula ise bedenin içinden gelen sinyalleri işler.","Touch and body senses pass through the thalamus to the postcentral gyrus just behind the central sulcus; the parietal lobe combines them with vision, while the insula handles signals from inside the body."]},
 {id:"gorme", sys:"gorme", n:["Görme","Vision"], s:["v1","ventral","dorsal","optrad"], view:"sagital", v3:"ic",
  lede:["Görme bilgisi oksipital kutuptaki V1'de başlar, sonra iki yola ayrılır: alt temporal loba giden \"ne\" yolu ve parietal loba giden \"nerede/nasıl\" yolu.","Visual information starts in V1 at the occipital pole and then splits into two streams: the \"what\" stream into the inferior temporal lobe and the \"where/how\" stream into the parietal lobe."]},
 {id:"dil", sys:"dil", n:["İşitme ve dil","Hearing and language"], s:["a1","wernicke","broca","arcuate","angular"], view:"yanal", v3:"yan",
  lede:["Ses, lateral oluğun içindeki işitsel kortekste çözümlenir; çoğu kişide sol yarıkürede Wernicke alanı anlamı, Broca alanı üretimi üstlenir ve ikisini arkuat fasikül bağlar.","Sound is analysed in auditory cortex inside the lateral sulcus; in most people Wernicke's area in the left hemisphere handles meaning, Broca's area handles production, and the arcuate fasciculus links the two."]},
 {id:"dikkat", sys:"dikkat", n:["Dikkat ve yürütücü işlevler","Attention and executive function"], s:["dlpfc","fef","ips","tpj","acc"], view:"yanal", v3:"yan",
  lede:["Dikkat tek bir merkezde değil, ağlarda çalışır: frontal göz alanı ve intraparietal oluk dikkati hedefe yönlendirir (dorsal ağ), temporoparyetal kavşak beklenmedik olana çevirir (ventral ağ), prefrontal korteks ve ön singulat süreci denetler.","Attention runs on networks, not a single centre: the frontal eye field and intraparietal sulcus aim it at goals (dorsal network), the temporoparietal junction swings it to the unexpected (ventral network), and prefrontal and anterior cingulate cortex keep the process in check."]},
 {id:"limbik", sys:"limbik", n:["Bellek ve limbik sistem","Memory and the limbic system"], s:["hippocampus","amygdala","fornix","cingulate","hypothalamus","ofc","uncinate"], view:"koronal", v3:"derin",
  lede:["Beynin iç kenarındaki halka (limbik sistem) yeni anıları kaydeder, duygusal önemi belirler ve bedenin iç dengesini yönetir. Hipokampus, forniks ve singulat bu halkanın bellek devresini oluşturur.","The ring along the brain's inner edge (the limbic system) records new memories, tags emotional significance and runs the body's internal balance. The hippocampus, fornix and cingulate form its memory circuit."]},
 {id:"bg", sys:"bg", n:["Bazal ganglionlar ve beyincik","Basal ganglia and cerebellum"], s:["caudate","putamen_gp","accumbens","midbrain","cerebellum"], view:"koronal", v3:"derin",
  lede:["Korteksin altındaki iki ayar döngüsü: bazal ganglionlar hangi hareketin ya da düşüncenin başlayacağını seçer, beyincik ise zamanlamayı ve hassasiyeti ayarlar. İkisi de talamus üzerinden kortekse geri döner.","Two tuning loops beneath the cortex: the basal ganglia choose which movement or thought gets to start, and the cerebellum adjusts timing and precision. Both report back to cortex through the thalamus."]}
];

/* ---------- arayüz metinleri / UI strings ---------- */
const UI = {
 tr:{labName:"V-Able Bilişsel Bilimler Laboratuvarı", uni:"RTEÜ · Eğitim Fakültesi", uniFull:"Recep Tayyip Erdoğan Üniversitesi, Eğitim Fakültesi", director:"Laboratuvar Yürütücüsü", eyebrow:"Etkileşimli atlas", title:"Fonksiyonel <span class='glow'>Nöroanatomi</span>", titlePlain:"Fonksiyonel Nöroanatomi",
  lede:"Beynin yapısından işlevine, oradan sınıfa: her bölge için ne yaptığı, hasar görürse ne olduğu ve özel eğitimdeki karşılığı.",
  lesson:"Ders", views:"Görünüm", map:"İşlev haritası", real:"Gerçek görüntü", slider:"Gerçek görüntü ile işlev haritası arasında kaydır", fn:"İşlev", dmg:"Hasar olursa", sp:"Özel eğitimdeki karşılığı",
  ai:"İllüstrasyon · yapay zekâ ile üretilmiş preparat görseli; gerçek doku fotoğrafı değildir.", realNote:"Gerçek preparat fotoğrafı", source:"Kaynak", schematic:"şematik",
  v3yan:"Yan", v3ust:"Üst", v3ic:"İç yüz", v3derin:"Derin yapılar", model3d:"fsaverage5 yüzeyi · ıslak doku görünümü · beyincik ve beyin sapı şematiktir", nowebgl:"Bu cihazda 3D görüntü açılamadı (WebGL yok).", loading:"Yükleniyor…",
  noHs:"Bu yapı bu görünümde işaretli değil; diğer görünümleri deneyin.", inView:"Bu görünümde", drag:"Sürükle", prev:"← Önceki ders", next:"Sonraki ders →", full:"Tam ekran aç ↗",
  disclaimer:"Eğitim amaçlıdır; tanı ya da tedavi için kullanılmaz. Beyin–davranış ilişkileri bireyden bireye değişir; özel eğitim önerileri bireysel değerlendirmenin yerini tutmaz.",
  foot:"Kod MIT, içerik CC BY 4.0. Yapay zekâ ile üretilmiş preparat görselleri illüstrasyondur. Gerçek fotoğraflar: John A. Beal, PhD (CC BY 2.5, Wikimedia Commons). Beyin yüzeyi: FreeSurfer fsaverage5 ve Desikan-Killiany atlası, ENIGMA Toolbox üzerinden (BSD-3). three.js (MIT).",
  edit:"Düzenleme modu: bir yapı seçip görsele tıklayın ya da noktaları sürükleyin; JSON'u kopyalayıp icerik.js'e yapıştırın.", copy:"Kopyala", copied:"Kopyalandı", realFail:"Gerçek fotoğraf yüklenemedi."},
 en:{labName:"V-Able Cognitive Science Lab", uni:"RTEÜ · Faculty of Education", uniFull:"Recep Tayyip Erdoğan University, Faculty of Education", director:"Lab Director", eyebrow:"Interactive atlas", title:"Functional <span class='glow'>Neuroanatomy</span>", titlePlain:"Functional Neuroanatomy",
  lede:"From brain structure to function to the classroom: for each region, what it does, what happens if it is damaged and what it means in special education.",
  lesson:"Lesson", views:"View", map:"Function map", real:"Real image", slider:"Slide between the real image and the function map", fn:"Function", dmg:"If damaged", sp:"In special education",
  ai:"Illustration · AI-generated specimen image; not a photograph of real tissue.", realNote:"Photograph of a real specimen", source:"Source", schematic:"schematic",
  v3yan:"Lateral", v3ust:"Top", v3ic:"Medial", v3derin:"Deep structures", model3d:"fsaverage5 surface · wet-tissue look · cerebellum and brainstem are schematic", nowebgl:"3D could not start on this device (no WebGL).", loading:"Loading…",
  noHs:"This structure is not marked in this view; try another view.", inView:"In this view", drag:"Drag", prev:"← Previous lesson", next:"Next lesson →", full:"Open full screen ↗",
  disclaimer:"For education only; not for diagnosis or treatment. Brain–behaviour links vary between individuals; special-education suggestions do not replace individual assessment.",
  foot:"Code MIT, content CC BY 4.0. AI-generated specimen images are illustrations. Real photographs: John A. Beal, PhD (CC BY 2.5, Wikimedia Commons). Brain surface: FreeSurfer fsaverage5 and the Desikan-Killiany atlas via the ENIGMA Toolbox (BSD-3). three.js (MIT).",
  edit:"Edit mode: pick a structure and click the image, or drag the pins; copy the JSON into icerik.js.", copy:"Copy", copied:"Copied", realFail:"The real photograph could not be loaded."}
};

return {SYS, IMG, MAP, S, L, UI};
})();
