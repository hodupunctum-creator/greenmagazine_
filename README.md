# 그린매거진 2027년 2월호 웹진

공개 주소: https://hodupunctum-creator.github.io/greenmagazine_/

이 저장소의 `dist/` 폴더가 실제 웹사이트입니다. 모든 HTML 서브페이지와 스타일, 스크립트, 이미지, 영상, 글꼴이 포함되어 있습니다.

## 수정할 파일

| 수정 내용 | 파일 |
| --- | --- |
| 메인 페이지 문구·구성 | `dist/index.html` |
| 메인 페이지 기사 목록·동작 | `dist/main.js` |
| 공통 디자인 | `dist/style.css`, `dist/main-screen.css` |
| 상세페이지 본문 | `dist/articles/*.html` |
| 상세페이지 디자인·동작 | `dist/articles/*.css`, `dist/articles/*.js` |
| 이미지·영상·글꼴 | `dist/media/`, `dist/articles/visuals/`, `dist/fonts/` |

`dist/main-screen.html`은 메인 페이지의 별도 화면 버전입니다. 메인 디자인을 함께 유지하려면 `dist/index.html`과 같은 내용을 반영해 주세요.

## 다른 사람과 공유하고 수정하기

1. 이 저장소의 **Code → Download ZIP**으로 전체 파일을 받거나 저장소를 복제합니다.
2. `dist/index.html`에서 메인을, `dist/articles/`의 HTML 파일에서 상세페이지를 수정합니다. 이미지 경로와 폴더 구조는 유지합니다.
3. 변경 내용을 GitHub의 `main` 브랜치에 올리면 GitHub Pages 배포가 자동으로 실행됩니다. 저장소에 직접 올릴 사람은 소유자가 GitHub에서 공동 작업자로 초대해야 합니다. 초대 없이도 저장소를 Fork하여 수정한 뒤 Pull Request를 보낼 수 있습니다.

로컬에서 확인할 때는 저장소 루트에서 아래 명령을 실행하고 `http://localhost:8000`을 엽니다.

```sh
python -m http.server 8000 --directory dist
```

`index.html`만 따로 전달하면 이미지·영상·글꼴과 서브페이지가 빠집니다. 전체 `dist/` 폴더를 함께 전달해 주세요. 딸기 취향 테스트는 별도 사이트인 https://hodupunctum-creator.github.io/greenmagazine/ 로 연결됩니다.
