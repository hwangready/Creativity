# AR 포토카드 (Copilot Connect Day 데모)

카메라 앞 손동작에 캐릭터 '코코'가 반응하고, 브이(✌️)로 포토카드를 만드는 웹 AR 데모.
카메라 영상과 사진은 브라우저 안에서만 처리되며 서버로 전송되지 않습니다.

- 손 추적·인물 분리: Google MediaPipe Tasks Vision 0.10.35 (Apache License 2.0, `lib/LICENSE-MediaPipe.txt`)
  - 모델: hand_landmarker (float16 v1), selfie_segmenter_landscape
- 3D: three.js 0.187.0 (MIT, app.bundle.js 에 포함)

`ar-photocard-standalone.html`은 앱 번들과 모델·MediaPipe 런타임을 포함한 단일 파일입니다. 카메라 사용을 위해 HTTPS 또는 localhost에서 여세요.
