<a href="https://www.surfsense.com/"><img width="1584" height="396" alt="readme_banner" src="https://github.com/user-attachments/assets/9361ef58-1753-4b6e-b275-5020d8847261" /></a>



<div align="center">
<a href="https://discord.gg/ejRNvftDp9">
<img src="https://img.shields.io/discord/1359368468260192417" alt="Discord">
</a>
<a href="https://www.reddit.com/r/SurfSense/">
<img src="https://img.shields.io/reddit/subreddit-subscribers/SurfSense?style=social" alt="Reddit">
</a>
</div>

<div align="center">

[English](README.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [हिन्दी](README.hi.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md)

</div>
<div align="center">
<a href="https://trendshift.io/repositories/13606" target="_blank"><img src="https://trendshift.io/api/badge/repositories/13606" alt="MODSetter%2FSurfSense | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</div>

# SurfSense
팀과 함께 내부 지식 기반에 연결하여 실시간으로 LLM과 채팅하세요. NotebookLM, Perplexity, Glean을 대체할 수 있는 오픈소스 대안(OSS)입니다.

SurfSense는 커스터마이징이 매우 자유로운 AI 리서치 에이전트로, 검색 엔진 (SearxNG, Tavily, LinkUp)을 비롯하여 Google Drive, Slack, Microsoft Teams, Linear, Jira, ClickUp, Confluence, BookStack, Gmail, Notion, YouTube, GitHub, Discord, Airtable, Google Calendar, Luma, Circleback, Elasticsearch, Obsidian 등 여러 외부 정보 소스에 연결하여 사용할 수 있습니다.

# 비디오 

https://github.com/user-attachments/assets/cc0c84d3-1f2f-4f7a-b519-2ecce22310b1

## 팟캐스트 샘플 영상

https://github.com/user-attachments/assets/a0a16566-6967-4374-ac51-9b3e07fbecd7


## SurfSense 사용 방법

### 클라우드 환경에서 사용

1. [surfsense.com](https://www.surfsense.com)에 접속하여 로그인합니다.

<p align="center"><img src="https://github.com/user-attachments/assets/b4df25fe-db5a-43c2-9462-b75cf7f1b707" alt="Login" /></p>

2. 제공되는 커넥터를 설정 및 연동한 후 동기화(sync)합니다. 새로운 데이터가 지속 동기화되도록 주기적 동기화 설정을 활성화하세요.

<p align="center"><img src="https://github.com/user-attachments/assets/59da61d7-da05-4576-b7c0-dbc09f5985e8" alt="Connectors" /></p>

3. 커넥터 데이터의 인덱싱(indexing)이 진행되는 동안, 사용자 문서를 우선 업로드할 수 있습니다.

<p align="center"><img src="https://github.com/user-attachments/assets/d1e8b2e2-9eac-41d8-bdc0-f0cdc405d128" alt="Upload Documents" /></p>

4. 모든 데이터 연동 및 색인이 완료되면 필요한 질문을 남기고 결과를 도출하세요 (활용 사례):

   - 기본 검색 및 출처 인용(Citation)

   <p align="center"><img src="https://github.com/user-attachments/assets/81e797a1-e01a-4003-8e60-0a0b3a9789df" alt="Search and Citation" /></p>

   - 멘션된 구체적 문서 기반의 질의응답 기능 지원(QNA)

   <p align="center"><img src="https://github.com/user-attachments/assets/be958295-0a8c-4707-998c-9fe1f1c007be" alt="Document Mention QNA" /></p>

   - 원하는 형식의 보고서 자동 작성 및 다운로드 기능 (PDF, DOCX, HTML, LaTeX, EPUB, ODT, 일반 텍스트 폼 지원됨)

   <p align="center"><img src="https://github.com/user-attachments/assets/9836b7d6-57c9-4951-b61c-68202c9b6ace" alt="Report Generation" /></p>

   - 팟캐스트 자동 오디오 생성 지원 (Podcast Generations)

   <p align="center"><img src="https://github.com/user-attachments/assets/58c9b057-8848-4e81-aaba-d2c617985d8c" alt="Podcast Generation" /></p>

   - 이미지 변환/생성 기능 도입

   <p align="center"><img src="https://github.com/user-attachments/assets/25f94cb3-18f8-4854-afd9-27b7bfd079cb" alt="Image Generation" /></p>

   - 향후 더 많은 기능이 추가 준비 중입니다.


### 직접 서비스 설치(Self Hosted)

데이터 프라이버시 유지와 완벽한 통제/제어를 원하신다면 귀하의 자체 구동 환경(infrastructure)에서 SurfSense 실행 구축을 고려하세요.

**사전 필수 설치 기기:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) 프로그램이 반드시 설치된 후 구동된 상태여야 합니다.

#### Linux / MacOS 사용자의 경우:

```bash
curl -fsSL https://raw.githubusercontent.com/MODSetter/SurfSense/main/docker/scripts/install.sh | bash
```

#### Windows 사용자의 경우 (PowerShell 이용):

```bash
irm https://raw.githubusercontent.com/MODSetter/SurfSense/main/docker/scripts/install.ps1 | iex
```

본 설치 스크립트는 매일 소프트웨어를 최신화 상태로 유지하기 위한 [Watchtower](https://github.com/nicholas-fedor/watchtower) 프로세스를 자동 적용합니다. 만일 자동 업데이트 건너뛰기를 원하시면 배포 명령 파라미터에 `--no-watchtower` 옵션을 입력하여 제외하세요.

Docker Compose 구성이나 추가적인 배포 옵션 등을 알아보기 위해서는 [공식 문서 (docs)](https://www.surfsense.com/docs/)를 살펴보시기 바랍니다.

### 실시간 공동 작업 방법 (버전 상태: Beta)

1. 멤버 리스트 관리(Manage Members) 페이지 탭으로 들어가 초대 기능을 제공하세요 (Invite 생성).

   <p align="center"><img src="https://github.com/user-attachments/assets/40ed7683-5aa6-48a0-a3df-00575528c392" alt="Invite Members" /></p>

2. 초대 링크/승인을 통해 가입한 팀원이 참여를 수락하면 기존의 SearchSpace가 팀 공유 구조로 상태가 변환됩니다.

   <p align="center"><img src="https://github.com/user-attachments/assets/ea4e1057-4d2b-4fd2-9ca0-cd19286a285e" alt="Invite Join Flow" /></p>

3. 채팅 창을 팀 공유 창 형태로 변환하세요.

   <p align="center"><img src="https://github.com/user-attachments/assets/17b93904-0888-4c3a-ac12-51a24a8ea26a" alt="Make Chat Shared" /></p>

4. 팀원들은 이제 공유된 이 공간에서 실시간 상호 협업 채팅을 개시할 수 있습니다.

   <p align="center"><img src="https://github.com/user-attachments/assets/83803ac2-fbce-4d93-aae3-85eb85a3053a" alt="Realtime Chat" /></p>

5. 팀원을 직접 태그해야 되는 사항이 있다면 코멘트 기능을 덧붙이세요.

   <p align="center"><img src="https://github.com/user-attachments/assets/3b04477d-8f42-4baa-be95-867c1eaeba87" alt="Realtime Comments" /></p>

## 핵심 요소 (Key Features)

| 기능 설명 | 도입 효과 요약 (Description) |
|---------|-------------|
| 오픈소스 제품 대안 (OSS) | 팀과의 실시간 정보 쉐어 시스템을 기반한 NotebookLM, Perplexity 및 Glean 서비스의 오프소스 직접 교체 도구. |
| 50여 가지를 넘는 파일 호환 | LlamaCloud 모듈, Unstructured 시스템, 혹은 Docling (로컬 전용)을 통해 문서, 사진 이미지, 동영상 첨부 파일 등을 가리지 않고 등록시킬수 있는 안정성 확보 구조 제공. |
| 하이브리드 검색엔진 | 계층화된 세부 인덱싱 과정(Hierarchical Indices)과 상호 순위 융합기반 처리 엔진(RRF, Reciprocal Rank Fusion)이 적용된 시맨틱 검색 결합 구조. 전문 풀 텍스트(Full Text Search) 정보도 완벽히 지원. |
| 인용표시형 답변 모델 | 사용자의 입력 검색 소스 DB 정보와 결합, 출처 링크 표식 기반(Cited)으로 완성된 Perplexity 스타일 응답 구성. |
| 딥 에이전트 인프라 구현 (Deep Architecture) | 최신 구조화된 [LangChain Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview) 의 AI 작동 프로세스 연동 구조 제공. |
| 폭넓은 LLM 호환성 지원 | OpenAI 전용 호환 모델 체계와 LiteLLM 도구의 결합. 100+개 이상의 대규모 언어 프롬프트 모델, 6000가지가 넘는 embedding models 체제 활용 외 현재 시장에 릴리스 된 수많은 다중 rerankers 체계를 포함. |
| 완벽한 프라이버시 유지 우선화 (Privacy First) | 당신의 소중한 정보를 외부에 노출시키지 않습니다. 강력한 로컬 호환성을 지원(vLLM, Ollama)하여 서버 내 보안 구축에 유리. |
| 사용자 다중 역할 관리 기능 (RBAC) 도입 | 등급 분류 시스템 구축 체계로 소유자 / 책임자 / 텍스트에디터 / 일반 뷰어 식 시스템 구성으로 사용자 계층 관리 지원. |
| 자동 오디오 팟캐스트 송출 지원 | 20초 안에 완성되는 오디오 브리핑 도구 지원! OpenAI, Azure, Kokoro TTS 같은 음성 생성 시스템 호환 연결 적용. |
| 자체 웹 브라우저 플러그인 도우미 (Browser Extension) | 크로스 브라우저 익스텐션 배포 지원. 각종 정보 페이지 저장과 보호가 필요한 웹페이지 콘텐츠 크롤링 툴 구비. |
| 25개 주요 인기 써드파티 어플리케이션 소스 호환 모듈 (커넥터) | 웹 탐색기(Search Engines), 구글 드라이브 시스템, 사내 협업 메신저 (Slack, Teams), 기타 노션(Notion), 업무 추척(Jira), GitHub, 디스코드 등등. [나머지 전체 지원 앱 리스트 확인하기](#external-sources) |
| 원클릭 자체 설치 모듈화 지원 | 모두와 공유된 100% 오픈소스 구조. 초급자를 배려한 원클릭 도커 스크립트를 포함할 뿐만 아니라 Docker Compose 프로덕션 레벨 지원의 전문화 가능. |

<details>
<summary><b>전체 호환 가능 플랫폼 어플리케이션 리스트 정리 (Full list of External Sources)</b></summary>
<a id="external-sources"></a>

Search Engines (Tavily, LinkUp) 플랫폼 · SearxNG 모듈 연동구조 통합 · Google Drive · Slack 사내 메신저 · Microsoft Teams · Linear · Jira 프로젝트 관리자 · ClickUp 지원 · Confluence 도구 플랫폼 결합 · BookStack 기능 연계 · Notion 노션 문서 · Gmail 기반 이메일 지원 · YouTube Videos 인바운드 통합 · GitHub 깃허브 · Discord 소통방 공유 · Airtable 지원 포함 · Google Calendar 연결 관리 · Luma 알림 소스 기반 통합 처리 · Circleback 모듈 · Elasticsearch · Obsidian 통합 커넥터 인테그레이션 등등 (앞으로 더욱 다양한 커넥터 서비스들이 곧 출시 준비 중입니다).

</details>


## 기능 추가 요청 및 프로젝트 개발 비전 제안 (FEATURE REQUESTS AND FUTURE)


**SurfSense 애플리케이션 프레임워크는 현재도 적극적으로 개발 및 업데이트 진행 중 상태입니다.** 당장 프로덕션 급에서 안정성을 발휘하기엔 이른 단계일 수 있지만, SurfSense 커뮤니티 개발 참여를 통해 당신은 더 단단한 이 서비스 플랫폼의 완성을 이끌어 나갈 중임이 될 자격이 충분합니다.

지금 즉시 [SurfSense의 비상업적 오픈 포럼 (Discord)](https://discord.gg/ejRNvftDp9) 서버에 참여하셔서 함께 소통합시다!

## 향후 로드맵 현황 알림 (Roadmap)

다음 기능들의 개발 진행 릴리스 시기와 현재 단계를 직접 확인 및 모니터링해보세요!  
우리의 프로젝트 퍼블릭 로드맵 게시판에 여러분의 다양한 지지와 피드백 등 코멘트를 기다립니다:

**비전 로드맵 포럼:** [SurfSense 2026 Roadmap](https://github.com/MODSetter/SurfSense/discussions/565)

**현재 구현 이슈/칸반 상태 모니터 보드:** [SurfSense Project Board](https://github.com/users/MODSetter/projects/3)


## 프로젝트 기여 안내 (Contribute)

저장소를 향한 당신의 작은 깃허브 별 주기 액션부터 새로운 기능 확장이나 성능 향상을 향한 백엔드 주요 변경 푸시 요청까지 여러분의 모든 노력과 참여를 진심으로 환대합니다. 상세한 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md) 안의 코드 및 매너 사항들을 읽고 참여 시작 점검에 포함하십시오.

지금까지 해당 기록에 족적을 새겨주신 모든 SurfSense 컨트리뷰터(Surfers)들을 위해 박수를 보냅니다:

<a href="https://github.com/MODSetter/SurfSense/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=MODSetter/SurfSense" />
</a>

## 성장 지표 확인 (Star History)

<a href="https://www.star-history.com/#MODSetter/SurfSense&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=MODSetter/SurfSense&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=MODSetter/SurfSense&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=MODSetter/SurfSense&type=Date" />
 </picture>
</a>

---
---
<p align="center">
    <img 
      src="https://github.com/user-attachments/assets/329c9bc2-6005-4aed-a629-700b5ae296b4" 
      alt="Catalyst Project" 
      width="200"
    />
</p>

---
---
