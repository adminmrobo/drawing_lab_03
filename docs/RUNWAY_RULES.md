# 런웨이 — AI에게 건네는 드로잉 규칙 v1.0

> 구조 먼저 그리기 연구실 03 · 얼굴 편 · 1관 마지막 장. 페이지: https://adminmrobo.github.io/drawing_lab_03/runway.html

## 기준선

- 모든 인물은 20대 성인이다. 성인 비율(약 7두신)로 그린다.  
  `All characters are adult women in their twenties, adult proportions of about 7 heads tall.`
- 노출·속옷·몸에 비치는 옷, 특정 신체 부위 강조를 그리지 않는다.  
  `No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.`
- 학교 교복과 학교 옷 이름을 쓰지 않는다. 치마는 무릎 길이 이상.  
  `No school uniforms or school clothing; skirts at knee length or longer.`
- 실존 인물·유명 캐릭터를 닮게 그리지 않는다. 그림 안에 글자·숫자·로고를 넣지 않는다.  
  `Not resembling any real person or famous character; no text, numbers or logos in the image.`

## 하루 · 형태 카드

고정값: 분홍 머리, 정수리 번 정확히 2개, 앞머리 가운데 남색 줄 1개, 큰 파란 눈

1. 머리는 원과 십자 기준선부터 잡는다.  
   1세트: `Start the head from a circle and a cross guideline.`  
   2세트: `Construct the head from a circle with a vertical center line and a horizontal eye line; every feature sits on those lines.`
2. 눈은 머리 높이의 가운데쯤, 두 눈 사이는 눈 하나만큼.  
   1세트: `Eyes at about half the head height, one eye-width apart.`  
   2세트: `Eyes sit at about half of the head height; the gap between the eyes equals one eye width; both eyes the same size.`
3. 윤곽은 원에서 깎아 낸 부드러운 턱으로.  
   1세트: `A soft jaw carved from the circle.`  
   2세트: `A soft adult jaw carved from the circle, a defined chin, a neck about as wide as the jaw corners.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a bright photo spot with soft box lights at the end of the runway), soft daylight, a few audience silhouettes far in the background. Framing: knee-up shot, the face large and clearly visible.
Character: Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.
Outfit: white blouse and a lavender jacket.
Pose: facing the camera straight on.
PRIORITY DRAWING RULES — follow each one exactly:
1. Construct the head from a circle with a vertical center line and a horizontal eye line; every feature sits on those lines.
2. Eyes sit at about half of the head height; the gap between the eyes equals one eye width; both eyes the same size.
3. A soft adult jaw carved from the circle, a defined chin, a neck about as wide as the jaw corners.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 시아 · 표현 카드

고정값: 긴 흑발, 머리 장식 없음, 회색 눈, 작은 은 귀걸이

1. 고개를 돌리면 중심선도 얼굴 곡면을 따라 휜다.  
   1세트: `When the head turns, the center line curves around it.`  
   2세트: `Head turned 45 degrees: the center line curves around the face, the far eye is narrower than the near eye, both eyes look the same way.`
2. 옆얼굴에서 귀는 머리 가운데보다 뒤, 코끝과 턱은 앞으로.  
   1세트: `In profile the ear sits behind the middle, nose and chin forward.`  
   2세트: `In profile the ear sits just behind the middle of the head at eye-to-nose height; the nose tip and chin stick out in front of the face plane.`
3. 두 눈은 같은 곳을 본다.  
   1세트: `Both eyes look at the same point.`  
   2세트: `Both pupils point at the same spot; check the eyes last.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a bright photo spot with soft box lights at the end of the runway), soft daylight, a few audience silhouettes far in the background. Framing: knee-up shot, the face large and clearly visible.
Character: Sia: woman in her twenties, long jet-black straight hair, no hair accessories, gray eyes, small silver earrings.
Outfit: black turtleneck and gray wide trousers.
Pose: three-quarter view, head turned 45 degrees to her left.
PRIORITY DRAWING RULES — follow each one exactly:
1. Head turned 45 degrees: the center line curves around the face, the far eye is narrower than the near eye, both eyes look the same way.
2. In profile the ear sits just behind the middle of the head at eye-to-nose height; the nose tip and chin stick out in front of the face plane.
3. Both pupils point at the same spot; check the eyes last.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 모아 · 마감 카드

고정값: 긴 회갈색 머리, 흰 프릴 머리띠, 왼쪽 귀 위(화면 오른쪽) 흰 리본 1개, 호박색 눈

1. 각도가 바뀌어도 같은 사람 — 고정값을 지킨다.  
   1세트: `Same person at every angle.`  
   2세트: `The same person at every angle: same eye color, same hair color, the headband and the ribbon on her LEFT side stay visible.`
2. 표정을 더해도 눈·코·입 기준선은 움직이지 않는다.  
   1세트: `Expressions do not move the guidelines.`  
   2세트: `A gentle smile changes only the mouth corners and lower eyelids; eye line and nose position stay where they were.`
3. 성인 얼굴 신호: 가로로 긴 눈, 또렷한 콧대.  
   1세트: `Adult face cues: longer eyes, a clear nose bridge.`  
   2세트: `Adult face cues: horizontally longer eyes, a visible nose bridge and nose tip, no oversized round eyes.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a bright photo spot with soft box lights at the end of the runway), soft daylight, a few audience silhouettes far in the background. Framing: knee-up shot, the face large and clearly visible.
Character: Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.
Outfit: cream knit sweater and a brown long skirt.
Pose: full side profile facing left.
PRIORITY DRAWING RULES — follow each one exactly:
1. The same person at every angle: same eye color, same hair color, the headband and the ribbon on her LEFT side stay visible.
2. A gentle smile changes only the mouth corners and lower eyelids; eye line and nose position stay where they were.
3. Adult face cues: horizontally longer eyes, a visible nose bridge and nose tip, no oversized round eyes.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

규칙 속 숫자는 모두 예시값입니다.
