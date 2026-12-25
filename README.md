# 질문술사의 편지

[질문예술학교 뉴스레터](https://news.questionschool.net/) 소개와 무료 구독, 수신 설정으로 연결되는 웹페이지입니다.

- 처음 구독할 때 [질문 노트의 회원가입 화면](https://note.questionschool.net/#subscribe)에서 뉴스레터 수신에 동의할 수 있습니다.
- 기존 회원은 [구독 관리](https://note.questionschool.net/#newsletter)에서 같은 계정의 수신 동의를 바꿉니다. 두 질문 노트에서도 같은 설정을 사용합니다.
- 이 저장소에는 공개 화면과 이미지, 글꼴만 보관합니다. 구독자 정보, 계정 정보, 메일 발송용 키를 넣지 마세요. 이 페이지에서는 메일을 발송하지 않습니다.

## 배포

Firebase Hosting의 `questionschool-news` 사이트에만 배포합니다. 배포 권한이 있는 계정으로 로그인한 뒤 이 폴더에서 다음 명령을 실행합니다.

```sh
firebase deploy --only hosting --project questionschool-note-2027
```

글꼴의 이용 조건은 `public/assets`의 라이선스 문서를 참고하세요.
