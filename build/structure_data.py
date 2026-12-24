# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
META = dict(repo="drawing_lab_03", series="구조 먼저 그리기 연구실 03 · 얼굴 편", short="얼굴 편", h1="구조 분해 — 완성된 얼굴에서 기준선을 꺼낸다",
 desc="완성된 얼굴 6장에서 기준선과 눈 사이 간격을 재고, 그 값을 문장으로 옮겨 다시 만듭니다.",
 lead="얼굴을 그릴 때 먼저 긋던 선을 이번에는 다 그린 얼굴에서 거꾸로 찾습니다. 숫자로 재 보면 ‘왠지 어색하다’가 어느 선 때문인지 말할 수 있습니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 파란 가로선이 눈 높이, 빨간 토막이 두 눈 사이입니다. 빨간 토막이 눈 하나 너비와 같으면 1.0배입니다.",
 note="정수리와 뒤통수는 머리카락에 가려 머리카락 겉선으로 쟀습니다. 큰 눈을 쓰는 애니풍 그림의 값이므로 실제 사람의 얼굴 비율과는 다릅니다.",
 key=[("eye","눈 높이와 눈 너비"),("con","두 눈 사이"),("ln","정수리·눈썹·코·턱 선"),("ten","입"),("out","얼굴 겉선"),("T","안경테")],
 guide_en="It is a face construction drawing: blue line = eye level, blue ovals = eye width and position, red bar = distance between the eyes, teal lines = top of head, brows, nose base and chin, orange line = mouth, gray = face outline.",
 foot="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 기준선은 자동 추출이 아니라 그림을 보고 직접 짚었습니다.")
def F(top,chin,cx,hw,eye,L,R,brow,nose,mouth,t=0,hair=None,fl=0): return ("face",top,chin,cx,hw,eye,L,R,brow,nose,mouth,t,hair,fl)
def N(f):
    _,top,chin,cx,hw,eye,L,R,brow,nose,mouth,t,h,_f=f; w=((L[1]-L[0])+(R[1]-R[0]))/2
    return [("눈 사이 ÷ 눈 너비",f"{(R[0]-L[1])/w:.2f}배",""),("눈 높이",f"정수리에서 {(eye-top)/(chin-top)*100:.0f}%","정수리가 0%, 턱끝이 100%입니다. 아래로 내려갈수록 앳되어 보입니다."),("눈 너비 ÷ 얼굴 너비",f"{w/(2*hw):.2f}배","")]
f1=F(72,419,311,105,296,(210,273),(341,408),233,335,368)
f2=F(60,479,298,120,323,(193,263),(327,407),281,390,417,0,203,30); g2=F(60,479,298,120,335,(193,263),(327,407),295,387,420,0,203,30)
f4=F(54,354,308,92,251,(226,283),(328,388),214,291,316); g4=F(54,354,308,92,248,(230,282),(334,386),212,291,316)
f5=F(70,447,303,98,317,(200,263),(323,403),253,363,395); g5=F(70,447,303,98,312,(207,271),(335,399),250,363,395)
f6=F(64,344,302,84,241,(225,280),(322,382),194,278,306,-8); g6=F(64,344,302,84,239,(224,276),(328,380),192,278,306,-8)
prof=[("path","M190,257 C188,120 250,57 340,57 C440,57 493,150 493,250 C493,320 470,360 430,392","out",3),("path","M190,257 L200,275 L167,307 L184,330 L182,342 L193,351 L188,362 L205,385 L217,397 L312,365","out",4),("line",[(140,270),(500,270)],"eye",3.5),("line",[(140,307),(400,307)],"ln",2),("line",[(140,397),(420,397)],"ln",2),("line",[(140,57),(500,57)],"ln",2),("line",[(167,307),(210,397)],"con",4),("path","M345,250 Q365,235 375,258 Q375,290 350,305","ten",5),("line",[(360,57),(360,410)],"ten",2.5,"6 6"),("dot",(223,270),"eye",9),("line",[(182,351),(212,351)],"ten",4)]
pg=[("path","M190,257 C188,120 250,64 330,64 C420,64 468,150 468,245 C468,310 450,355 415,388","out",3)]+prof[1:]
ITEMS=[
dict(id="gap",key="st03_gap",img="d2_moa_gap_one",vb="120 20 360 540",name="정면의 모아 — 눈 하나만큼 띄우기",lead="두 눈 사이에 눈이 하나 더 들어갈 만큼 띄운 얼굴입니다.",**{"from":("01_front_female.html","1부")},
 s=[f1],n=N(f1),
 pr=[("기준선","눈은 얼굴 가운데보다 아래에 둡니다.","Face lines: front view, eye line at about 60 percent of the way from the top of the head to the chin, level and horizontal."),("눈","눈 사이는 눈 하나 너비입니다.","Eyes: the distance between the two eyes equals exactly one eye width."),("코와 입","코는 점처럼 작게, 입은 짧게 둡니다.","Nose and mouth: a tiny nose just below the eyes, a short relaxed smile centered on the vertical axis.")],
 fix=("간격은 요청대로 나왔습니다. 눈이 많이 내려와 있어 조금 앳되어 보이니, 눈 높이를 올려 봅니다.","Raise the eye line slightly and lengthen the lower face so she clearly reads as a woman in her late twenties."),
 g=[F(72,424,311,103,284,(212,270),(341,399),226,335,374)],
 to="눈 높이만 올린 모아",who=MOA+", wearing a camel cardigan over a white blouse with a plaid bow",ref="moa_anime_base.png",why="같은 인물에서 가로선 하나만 옮겼을 때 나이 느낌이 어떻게 달라지는지 봅니다."),
dict(id="thirds",key="st03_thirds",img="d4_doctor_thirds",vb="80 0 400 600",name="박사 — 이마, 가운데, 아래를 같게",lead="‘세 간격을 같게’라고 요청해 받은 얼굴입니다. 실제로 같은지 재 봅니다.",**{"from":("02_front_male.html","2부")},
 s=[f2],n=[("이마 : 가운데 : 아래",f"{281-203} : {390-281} : {479-390}","이마선에서 눈썹, 눈썹에서 코끝, 코끝에서 턱끝까지의 길이(픽셀)입니다. 같다면 세 수가 비슷해야 합니다.")]+N(f2),
 pr=[("기준선","이마선에서 턱까지 셋으로 똑같이 나눕니다.","Face lines: front view, hairline to brows, brows to nose base, and nose base to chin are three equal distances."),("눈","눈썹을 굵게, 안경을 눈 높이에 둡니다.","Eyes: thick black eyebrows, teal rectangular glasses centered on the eye line."),("턱","턱은 넓고 끝은 평평합니다.","Jaw: wide jaw with a flat chin, thick neck, adult male face.")],
 fix=("가운데가 가장 깁니다. 문장으로 ‘같게’라고만 하면 얼마나 같아야 하는지 전해지지 않습니다. 눈썹을 내린 구조도를 함께 넣습니다.","Lower the eyebrows and glasses a little so the middle third is not longer than the forehead or the lower third."),
 g=[g2],to="세 간격을 맞춘 박사",who=DOC+", wearing a white lab coat over a black vest, white shirt and black tie",ref="doctor_sheet.png",why="같은 문장에 구조도를 더했을 때 세 간격이 실제로 가까워지는지 다시 잽니다."),
dict(id="profile",key="st03_profile",img="d5_sia_profile_left",vb="100 30 400 600",name="시아의 옆얼굴 — 귀는 가운데보다 뒤",lead="옆얼굴에서 가장 자주 틀리는 귀의 자리를 봅니다.",**{"from":("03_profile.html","3부")},
 s=prof,n=[("코끝에서 귀까지",f"머리 앞뒤 길이의 {(360-167)/(493-167)*100:.0f}%","50%를 넘으면 귀가 가운데보다 뒤에 있습니다."),("머리 앞뒤 ÷ 위아래",f"{(493-167)/(397-57):.2f}배","머리카락까지 넣은 값입니다."),("입술","코끝과 턱끝을 이은 선 가까이","빨간 비스듬한 선으로 봅니다.")],
 pr=[("기준선","왼쪽을 보는 완전한 옆모습입니다.","Face lines: exact side view facing the viewer's left, eye line level, only one eye visible."),("귀","귀는 가운데보다 조금 뒤, 눈과 코 사이 높이입니다.","Ear: placed slightly behind the middle of the head, its top at brow level and its bottom at nose level."),("입체","이마, 코끝, 입술, 턱이 차례로 이어집니다.","Profile line: small nose tip, lips close to the line from nose tip to chin, soft chin.")],
 fix=("머리카락이 부풀어 뒤통수가 조금 크게 보입니다.","The hair lies flat against the back of the skull, no extra volume behind the head."),
 g=pg,to="뒤통수를 줄인 시아",who=SIA+", wearing a black dress with a white frilled apron and a gray bow",ref="sia_anime_base.png",why="뒤통수를 줄여도 귀의 자리가 유지되는지 봅니다."),
dict(id="calm",key="st03_calm",img="d10_sia_neutral",vb="130 30 340 510",name="담담한 시아 — 눈 사이가 좁을 때",lead="차분하고 집중한 인상을 주는 얼굴입니다. 눈 사이를 재면 까닭이 보입니다.",**{"from":("05_ai_face.html","5부")},
 s=[f4],n=N(f4),
 pr=[("기준선","정면이고 눈 높이는 수평입니다.","Face lines: front view, eye line level and horizontal."),("눈","눈 사이를 눈 하나 너비까지 벌립니다.","Eyes: slightly narrower eyes, the distance between them equals exactly one eye width."),("표정","힘을 뺀 입과 곧은 눈썹입니다.","Expression: calm and neutral, relaxed straight brows, a barely visible smile.")],
 fix=("눈 사이가 눈 하나보다 좁습니다. 눈을 조금 줄이고 바깥으로 옮깁니다.","Move both eyes slightly outward; do not let them drift toward the nose."),
 g=[g4],to="눈 사이를 벌린 시아",who=SIA+", wearing a black dress with a white frilled apron and a gray bow",ref="sia_anime_base.png",why="간격만 바꿨을 때 인상이 부드러워지는지 봅니다."),
dict(id="glass",key="st03_glass",img="d8_haru_underrim",vb="80 20 400 600",name="안경 쓴 하루 — 테가 눈을 가리지 않게",lead="위 테가 없는 안경이라 눈동자가 그대로 보입니다.",**{"from":("04_variation.html","4부")},
 s=[f5,("path","M192,328 L210,358 Q216,363 230,362 L262,360 Q276,352 283,332 Q303,326 318,332 Q322,350 328,354 L395,354 Q406,340 406,316","T",5)],n=N(f5)+[("안경 아래 테",f"눈에서 머리 길이의 {(360-317)/(447-70):.2f}배 아래","")],
 pr=[("기준선","정면이고 눈 높이는 수평입니다.","Face lines: front view, eye line level and horizontal."),("안경","아래 테만 있는 안경입니다. 테는 눈 아래를 지납니다.","Glasses: under-rim glasses only, no frame above the eyes, the lower rim passes below the eyes and never crosses the irises."),("눈","눈 사이는 눈 하나 너비입니다.","Eyes: the distance between the eyes equals exactly one eye width.")],
 fix=("안경다리와 코 받침은 잘 나왔고, 눈 사이가 조금 좁습니다. 눈 사이를 맞추면 안경다리 사이도 여유가 생깁니다.","The bridge of the glasses sits exactly on the vertical center line."),
 g=[g5,("path","M196,325 L212,356 Q218,362 232,361 L262,360 Q276,352 285,330 Q303,324 321,330 Q328,352 340,360 L385,360 Q402,350 408,316","T",5)],to="눈 사이를 맞춘 하루",who=HARU+", wearing a lavender hoodie and a white lab coat",ref="haru_anime_base.png",why="안경과 눈을 한꺼번에 맞출 때 구조도가 도움이 되는지 봅니다."),
dict(id="tilt",key="st03_tilt",img="d12_moa_adult",vb="130 30 340 510",name="고개를 기울인 모아 — 선도 함께 기운다",lead="고개를 기울이면 눈 선과 입 선이 같은 각도로 기웁니다.",**{"from":("06_failure_lab.html","6부")},
 s=[f6],n=[("고개 기울기",f"{math.degrees(math.atan2(14,99)):.0f}°, 화면 왼쪽이 낮음","두 눈의 가운데를 이은 선으로 쟀습니다.")]+N(f6),
 pr=[("기준선","고개를 8도쯤 기울이고, 모든 가로선을 함께 기울입니다.","Face lines: head tilted about 8 degrees, the eye on the viewer's left is lower; brows, eyes, nose and mouth all share the same tilt."),("눈","눈 사이는 눈 하나 너비입니다.","Eyes: the distance between the eyes equals exactly one eye width."),("표정","입을 벌려 밝게 웃습니다.","Expression: bright open-mouth smile, eyes open.")],
 fix=("기울기는 잘 맞습니다. 다만 두 눈이 조금 몰려 있어 간격을 함께 고칩니다.","Keep the vertical face axis perpendicular to the tilted eye line, all the way down to the chin."),
 g=[g6],to="간격을 고친 모아",who=MOA+", wearing a camel cardigan over a white blouse with a plaid bow",ref="moa_anime_base.png",why="기울기와 간격을 한 번에 지키는지 봅니다."),
]
RES = {'gap': ('B', 'B의 눈 높이는 정수리에서 약 59%로, 목표한 60%에 맞았습니다(원래 65%). 눈 사이는 눈 하나 너비를 지켰습니다. 얼굴 아래쪽이 길어져 원래 그림보다 어른스러워 보입니다. 구도 줄을 더해 다시 만든 A는 약 57%였고, 눈 사이는 1.3배로 벌어졌습니다.'),
  'thirds': ('B', 'B에서 다시 재면 이마 120, 가운데 130, 아래 130쯤으로 세 간격이 거의 같아졌습니다(원래 78 : 109 : 89). 대신 표정이 활짝 웃는 얼굴로 바뀌었습니다. 기준 그림의 웃음이 따라온 것이니 표정도 문장에 적어야 합니다. 다시 만든 A는 약 100 : 135 : 125로 이마가 짧습니다.'),
  'profile': ('B', 'B의 귀는 앞뒤 길이의 약 58% 자리로 원래 그림과 거의 같습니다. 줄이려던 뒤통수는 거의 줄지 않았습니다. 긴 머리카락이 덮고 있으면 머리뼈 선만으로는 부피를 줄이기 어렵습니다. 다시 만든 A의 귀도 약 58% 자리에 있어 둘의 차이가 거의 없습니다.'),
  'calm': ('B', '눈 사이가 눈 너비의 0.77배에서 약 1.15배로 벌어졌습니다. 목표한 1배보다 조금 넓지만, 인상은 확실히 부드러워졌습니다. 다시 만든 A도 약 1.15배로 똑같이 벌어졌습니다.'),
  'glass': ('B', '눈 사이가 0.84배에서 약 1.1배로 벌어졌고, 안경테는 눈동자를 가리지 않습니다. 네모에 가깝던 안경은 둥근 모양이 되었습니다. 다시 만든 A는 약 0.87배로 거의 벌어지지 않았습니다.'),
  'tilt': ('B', '눈 사이는 0.73배에서 약 1.05배로 맞았습니다. 고개는 8도를 요청했는데 약 15도까지 기울었고, 구도도 허리까지 넓어졌습니다. 구도 줄을 더해 다시 만든 A는 약 9도로 요청에 더 가깝고, 눈 사이도 1배쯤입니다. 이 그림에서는 구도를 적은 문장이 구조도보다 나았습니다.')}
for _i in ITEMS: _i["res"] = RES.get(_i["id"])
META["found"] = ['여섯 장을 견주어 보니', '눈 사이 간격과 눈 높이는 구조도를 넣자 목표에 가까워졌습니다. 고개 각도와 뒤통수 부피는 잘 따라오지 않았습니다.', 'A와 B는 조건이 똑같은 비교가 아닙니다. 요청문에 ‘얼굴을 크게’라는 구도 줄이 빠져 있었고, 그래서 A는 여섯 장 모두 온몸이 나왔습니다. B는 구조도가 구도까지 정해 주어 얼굴이 크게 나왔습니다. 문장만 쓸 때는 구도 줄을 꼭 넣어야 한다는 것도 이번에 얻은 결과입니다.', '구조도의 크기와 자리까지 똑같이 옮겨지지는 않았습니다. 얼굴이 구조도보다 조금 작게, 위쪽에 놓였습니다. 그래서 겹쳐 보는 그림은 정수리와 턱을 맞춘 뒤 비율만 견주었습니다.', 'B의 숫자는 완성된 그림에 눈금을 대고 눈으로 잰 값입니다. 한 번씩만 만들어 본 결과라 다시 만들면 달라질 수 있습니다.']
FIT = {"gap": (72, 424, 311, 72, 508, 302), "thirds": (203, 479, 298, 225, 605, 303), "profile": (57, 397, 167, 33, 480, 122), "calm": (54, 354, 308, 15, 528, 305), "glass": (70, 447, 303, 75, 578, 308), "tilt": (64, 344, 302, 60, 390, 312)}
for _i in ITEMS: _i["fit"] = FIT[_i["id"]]

META["v1"] = True

# 다시 만든 A까지 넣은 정리
for _i in ITEMS:
    if _i["id"]=="tilt": _i["res"]=("A",_i["res"][1])
    if _i["id"] in ("profile","calm"): _i["res"]=("=",_i["res"][1])
META["found"]=["여섯 장을 견주어 보니","눈 높이, 안경을 쓴 눈 사이, 얼굴의 세 간격은 구조도를 넣은 B가 목표에 더 가까웠습니다. 귀의 자리와 눈 사이 간격 하나는 문장만으로도 똑같이 나왔습니다.","처음 만든 A는 여섯 장 모두 온몸이 나왔습니다. 요청문에 ‘얼굴을 크게’라는 구도 줄이 빠져 있었기 때문입니다. 한 줄을 더해 다시 만들자 모두 얼굴이 크게 나왔고, 고개 각도는 A가 B보다 정확했습니다. 구조도를 쓰더라도 구도는 문장으로 함께 적는 편이 좋습니다.","A에는 구도 줄이 있고 B에는 없으니 조건이 똑같은 비교는 아닙니다. 구조도의 크기와 자리까지 똑같이 옮겨지지도 않아서, 겹쳐 보는 그림은 정수리와 턱을 맞춘 뒤 비율만 견주었습니다.","숫자는 완성된 그림에 눈금을 대고 눈으로 잰 값입니다. 한 번씩만 만들어 본 결과라 다시 만들면 달라질 수 있습니다."]
