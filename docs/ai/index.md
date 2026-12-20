---
title: AI 工具与消费成本档案（45 份）
seoTitle: AI工具大全与订阅成本核查：免费版/付费版边界及使用限制｜梯子优选
description: 完整导入 45 份 AI 工具实体档案（涵盖 8 大分类），聚焦免费版与付费版边界、网页订阅与 API 余额分离、地区与账户政策核查以及历史下线项目提醒。
dateModified: 2026-12-20
schemaType: CollectionPage
ogImage: /brand/cover-default.svg
faqs:
  - q: 购买机场套餐是否就一定能使用 ChatGPT、Claude 或 Gemini？
    a: 不是。AI 工具的使用资格、订阅付费与网络代理服务完全独立，受平台支持地区政策、账号风控、年龄与账单条件共同约束。本站严禁承诺购买任意机场即可获得 AI 产品使用资格。
  - q: 网页版 AI 订阅（如 ChatGPT Plus / Claude Pro）包含 API 额度吗？
    a: 通常不包含。在多数平台（如 OpenAI、Anthropic、DeepSeek 等）的计费体系中，网页对话订阅权益与开发者 API 调用余额是两套独立账本，购买前须在官方定价页分别确认。
  - q: 为什么档案中的 Sora 被标为「历史档案」？
    a: 根据来源档案 AI-032 记录，Sora 已被标记为历史档案（引用 OpenAI 官方停服说明链接），本站严格保留其历史记录并禁止继续展示旧注册入口或承诺当前可用。
  - q: 免费 AI 工具就等于可以免费商用、免水印且永久免费吗？
    a: 不是。免费版通常伴随模型降级、每日调用上限、水印或禁止商用限制，且平台可能随时调整额度政策；涉及商业发布前须核对对应版本的官方服务条款。
  - q: 本地部署工具（如 Ollama、LM Studio）是否绝对零成本且完全离线？
    a: 并非绝对零成本。本地推理免除按量 API 费，但仍需承担电脑显卡/内存硬件成本与电力消耗；且扩展插件、模型下载与远程接入可能涉及联网请求，须分别核对。
  - q: 这 45 份档案是否代表本站已完成 45 个产品的实测横评？
    a: 不是。45 份档案来自授权知识库整理，记录官方定位、入口与关键使用限制，当前实际账户实测状态均为「未实测」，不生成虚构速度或能力评分。
  - q: 从哪里查看 AI 短剧与漫剧制作相关的垂直工具清单？
    a: 可进入本站垂直专题 /ai/short-drama/（完整收录 40 份短剧制作工具、六大制作环节与九步工作流），部分共有工具（如 ChatGPT、Claude、Gemini、Runway 等）复用同一研究实体口径。
---

# AI 工具与消费成本档案（45 份）

<EditorialReviewStatus status="pending_human_review" date="2026-12-20" source-note="通用AI工具大全与SEO_GEO_AEO知识库_V1.0（src-05）" disclaimer="AI 工具的实时定价、免费额度、模型版本与地区可用性均以各官方平台最新页面为准；本站不对任何平台承诺账号资格或商用授权。" />

<div class="ty-answer-box">
<strong>直接摘要（Answer-First）：</strong>本页是梯子优选的 AI 工具消费研究扩展库，完整收录 <strong>45 份工具档案（8 大分类）</strong>。与纯导航站不同，我们重点帮消费者核清三笔账：<strong>① 订阅会员与 API 余额是否分开计费</strong>；<strong>② 免费版与付费版之间有哪些真实使用限制</strong>；<strong>③ 网络服务与 AI 账号资格完全独立</strong>（详见 <a href="/scenarios/ai/">AI 工具与流媒体核查指南</a>）。
</div>

- 垂直专题入口：[AI 短剧与 AI 漫剧制作工具档案（40 份 · 六类工具 · 九步工作流）](/ai/short-drama/)
- 关联资源入口：[免费资源分享档案（48 份 · 含免费 AI 资源类）](/resources/)

<AiToolsExplorer />

## 一、8 大分类分布与消费核查重点

按 `data/ai-tools.json` 实际导入结果，45 份档案分布如下：

<div class="ty-table-wrap">
  <table class="ty-table">
    <thead>
      <tr>
        <th>分类</th>
        <th>档案数</th>
        <th>代表工具</th>
        <th>最容易踩坑的消费误区</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>对话助手</strong></td><td class="ty-num">9</td><td>ChatGPT、Claude、Gemini、DeepSeek、Kimi</td><td>把网页长文输出当作事实可靠；混淆网页会员与 API 额度</td></tr>
      <tr><td><strong>编程开发</strong></td><td class="ty-num">7</td><td>OpenAI Codex、Google Antigravity、Claude Code、Cursor、GitHub Copilot</td><td>把 IDE 订阅、CLI 登录额度与第三方 API key 计费混为一谈</td></tr>
      <tr><td><strong>图像设计</strong></td><td class="ty-num">6</td><td>Midjourney、ChatGPT Image、Adobe Firefly、Canva AI、FLUX、Ideogram</td><td>误把生成图片当作可编辑源文件或拥有商标独占权</td></tr>
      <tr><td><strong>本地与自动化</strong></td><td class="ty-num">6</td><td>Ollama、LM Studio、Hugging Face、OpenRouter、Dify、n8n</td><td>忽略硬件门槛、自托管与云端许可证差异及密钥安全风险</td></tr>
      <tr><td><strong>办公翻译</strong></td><td class="ty-num">5</td><td>Microsoft Copilot、Notion AI、Gamma、DeepL、Grammarly</td><td>忽略企业租户权限与敏感文档数据处理条款</td></tr>
      <tr><td><strong>视频制作</strong></td><td class="ty-num">5</td><td>Runway、Google Flow、可灵AI、即梦AI、Sora（历史档案）</td><td>忽略积分重试损耗、水印规则，以及历史停服项目（Sora）</td></tr>
      <tr><td><strong>搜索研究</strong></td><td class="ty-num">4</td><td>Perplexity、Gemini Notebook、Elicit、Consensus</td><td>把引用链接数量直接等同于答案准确率</td></tr>
      <tr><td><strong>语音音乐</strong></td><td class="ty-num">3</td><td>ElevenLabs、Suno、Udio</td><td>未经授权进行声音克隆，或误以为生成音乐自动拥有排他版权</td></tr>
    </tbody>
  </table>
</div>

## 二、45 份 AI 工具完整静态核查表（无 JS 可读）

全部条目严格对齐 `data/ai-tools.json`，外部官方链接统一附加 `rel="noopener noreferrer"`：

<div class="ty-table-wrap">
  <table class="ty-table">
    <thead>
      <tr>
        <th>编号</th>
        <th>名称（点击官方入口）</th>
        <th>分类</th>
        <th>提供方</th>
        <th>核心使用限制与核查提示</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="ty-num">AI-001</td><td><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer"><strong>ChatGPT</strong></a></td><td>对话助手</td><td>OpenAI</td><td>订阅权益不等于 API 余额；地区、年龄、账号、组织策略均可能限制功能</td></tr>
      <tr><td class="ty-num">AI-002</td><td><a href="https://claude.ai/" target="_blank" rel="noopener noreferrer"><strong>Claude</strong></a></td><td>对话助手</td><td>Anthropic</td><td>支持地区及产品权限应查看官方政策；长文输出不等于事实可靠</td></tr>
      <tr><td class="ty-num">AI-003</td><td><a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer"><strong>Gemini</strong></a></td><td>对话助手</td><td>Google</td><td>网页、App、Workspace 及 API 的地区和账户条件不同</td></tr>
      <tr><td class="ty-num">AI-004</td><td><a href="https://grok.com/" target="_blank" rel="noopener noreferrer"><strong>Grok</strong></a></td><td>对话助手</td><td>xAI（主体待核）</td><td>社交平台信息并不一定可靠；主体名称、功能与价格需核对</td></tr>
      <tr><td class="ty-num">AI-005</td><td><a href="https://chat.deepseek.com/" target="_blank" rel="noopener noreferrer"><strong>DeepSeek</strong></a></td><td>对话助手</td><td>深度求索</td><td>网页额度、API 计费与开放模型许可证不能混为一谈</td></tr>
      <tr><td class="ty-num">AI-006</td><td><a href="https://www.kimi.com/" target="_blank" rel="noopener noreferrer"><strong>Kimi</strong></a></td><td>对话助手</td><td>月之暗面</td><td>实际文件容量及模型权限按产品页面确认；不上传未经许可的公司资料</td></tr>
      <tr><td class="ty-num">AI-007</td><td><a href="https://www.qianwen.com/" target="_blank" rel="noopener noreferrer"><strong>千问（Qwen）</strong></a></td><td>对话助手</td><td>阿里巴巴</td><td>不要把开放权重模型许可直接套用于网页版服务</td></tr>
      <tr><td class="ty-num">AI-008</td><td><a href="https://www.doubao.com/" target="_blank" rel="noopener noreferrer"><strong>豆包</strong></a></td><td>对话助手</td><td>字节跳动</td><td>网页、手机、企业及 API 的模型能力和使用权限可能不同</td></tr>
      <tr><td class="ty-num">AI-009</td><td><a href="https://yuanbao.tencent.com/" target="_blank" rel="noopener noreferrer"><strong>腾讯元宝</strong></a></td><td>对话助手</td><td>腾讯</td><td>不能假定所有腾讯服务数据均可被助手读取</td></tr>
      <tr><td class="ty-num">AI-010</td><td><a href="https://copilot.microsoft.com/" target="_blank" rel="noopener noreferrer"><strong>Microsoft Copilot</strong></a></td><td>办公翻译</td><td>Microsoft</td><td>工作账户、许可和租户权限决定办公数据访问范围</td></tr>
      <tr><td class="ty-num">AI-011</td><td><a href="https://github.com/openai/codex" target="_blank" rel="noopener noreferrer"><strong>OpenAI Codex</strong></a></td><td>编程开发</td><td>OpenAI</td><td>ChatGPT 额度和 API key 计费分开；禁止默认部署或提交生产代码</td></tr>
      <tr><td class="ty-num">AI-012</td><td><a href="https://antigravity.google/" target="_blank" rel="noopener noreferrer"><strong>Google Antigravity</strong></a></td><td>编程开发</td><td>Google</td><td>具体模型、额度和执行权限随账户及版本变化；不可凭旧截图断言</td></tr>
      <tr><td class="ty-num">AI-013</td><td><a href="https://code.claude.com/docs/en/overview" target="_blank" rel="noopener noreferrer"><strong>Claude Code</strong></a></td><td>编程开发</td><td>Anthropic</td><td>CLI 登录、API key、权限批准及费用不能与 Claude 网页默认等同</td></tr>
      <tr><td class="ty-num">AI-014</td><td><a href="https://cursor.com/" target="_blank" rel="noopener noreferrer"><strong>Cursor</strong></a></td><td>编程开发</td><td>Cursor / Anysphere</td><td>模型费用及套餐权益须查最新价格；不保证第三方模型全部包含</td></tr>
      <tr><td class="ty-num">AI-015</td><td><a href="https://github.com/features/copilot" target="_blank" rel="noopener noreferrer"><strong>GitHub Copilot</strong></a></td><td>编程开发</td><td>GitHub</td><td>组织许可和编辑器版本可能限制功能；生成代码需审查</td></tr>
      <tr><td class="ty-num">AI-016</td><td><a href="https://devin.ai/desktop" target="_blank" rel="noopener noreferrer"><strong>Devin Desktop（原 Windsurf）</strong></a></td><td>编程开发</td><td>Cognition</td><td>不要将桌面产品和云端 Devin 代理的额度、授权混同</td></tr>
      <tr><td class="ty-num">AI-017</td><td><a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer"><strong>Google AI Studio</strong></a></td><td>编程开发</td><td>Google</td><td>免费试验额度与生产 API 价格不同；地区、数据使用条款必须核对</td></tr>
      <tr><td class="ty-num">AI-018</td><td><a href="https://www.perplexity.ai/" target="_blank" rel="noopener noreferrer"><strong>Perplexity</strong></a></td><td>搜索研究</td><td>Perplexity</td><td>存在引文错误及过时来源，不能把引用数量作为正确率</td></tr>
      <tr><td class="ty-num">AI-019</td><td><a href="https://workspace.google.com/products/gemini-notebook/" target="_blank" rel="noopener noreferrer"><strong>Gemini Notebook（原 NotebookLM）</strong></a></td><td>搜索研究</td><td>Google</td><td>来源覆盖、账户权限、文件上限及音频功能按当前文档确认</td></tr>
      <tr><td class="ty-num">AI-020</td><td><a href="https://elicit.com/" target="_blank" rel="noopener noreferrer"><strong>Elicit</strong></a></td><td>搜索研究</td><td>Elicit</td><td>检索范围及提取可能遗漏，不替代完整系统综述</td></tr>
      <tr><td class="ty-num">AI-021</td><td><a href="https://consensus.app/" target="_blank" rel="noopener noreferrer"><strong>Consensus</strong></a></td><td>搜索研究</td><td>Consensus</td><td>研究间存在异质性，不能把简化结论当作科学共识</td></tr>
      <tr><td class="ty-num">AI-022</td><td><a href="https://www.midjourney.com/" target="_blank" rel="noopener noreferrer"><strong>Midjourney</strong></a></td><td>图像设计</td><td>Midjourney</td><td>商用权限、公开展示、隐私模式及输出规格依实际条款</td></tr>
      <tr><td class="ty-num">AI-023</td><td><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer"><strong>ChatGPT Image</strong></a></td><td>图像设计</td><td>OpenAI</td><td>生成图片不等于可编辑设计源文件；尊重肖像权及版权</td></tr>
      <tr><td class="ty-num">AI-024</td><td><a href="https://firefly.adobe.com/" target="_blank" rel="noopener noreferrer"><strong>Adobe Firefly</strong></a></td><td>图像设计</td><td>Adobe</td><td>不同模型和订阅的版权条款、积分及功能可能不同</td></tr>
      <tr><td class="ty-num">AI-025</td><td><a href="https://www.canva.com/" target="_blank" rel="noopener noreferrer"><strong>Canva AI</strong></a></td><td>图像设计</td><td>Canva</td><td>模板素材、生成内容及商业使用许可需分别核实</td></tr>
      <tr><td class="ty-num">AI-026</td><td><a href="https://bfl.ai/" target="_blank" rel="noopener noreferrer"><strong>FLUX</strong></a></td><td>图像设计</td><td>Black Forest Labs</td><td>不同版本许可证、硬件要求及 API 计费不同</td></tr>
      <tr><td class="ty-num">AI-027</td><td><a href="https://ideogram.ai/" target="_blank" rel="noopener noreferrer"><strong>Ideogram</strong></a></td><td>图像设计</td><td>Ideogram</td><td>生成 Logo 并不代表具有商标独占权；准确文字仍需人工校对</td></tr>
      <tr><td class="ty-num">AI-028</td><td><a href="https://runway.com/" target="_blank" rel="noopener noreferrer"><strong>Runway</strong></a></td><td>视频制作</td><td>Runway</td><td>生成耗时、模型选择及版权条件依版本；不使用未经授权的人像</td></tr>
      <tr><td class="ty-num">AI-029</td><td><a href="https://labs.google/fx/" target="_blank" rel="noopener noreferrer"><strong>Google Flow</strong></a></td><td>视频制作</td><td>Google</td><td>入口、模型、国家及积分条件需查当期官方页面</td></tr>
      <tr><td class="ty-num">AI-030</td><td><a href="https://klingai.com/" target="_blank" rel="noopener noreferrer"><strong>可灵AI</strong></a></td><td>视频制作</td><td>快手</td><td>地区入口、积分及商用条件需核对，不保证无水印</td></tr>
      <tr><td class="ty-num">AI-031</td><td><a href="https://jimeng.jianying.com/" target="_blank" rel="noopener noreferrer"><strong>即梦AI</strong></a></td><td>视频制作</td><td>字节跳动</td><td>生成视频不等于原图像素无损动画；权益按当前页面</td></tr>
      <tr><td class="ty-num">AI-032</td><td><a href="https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation" target="_blank" rel="noopener noreferrer"><strong>Sora（历史档案）</strong></a></td><td>视频制作</td><td>OpenAI</td><td>历史停服记录，不得继续展示旧注册入口或承诺可用</td></tr>
      <tr><td class="ty-num">AI-033</td><td><a href="https://elevenlabs.io/" target="_blank" rel="noopener noreferrer"><strong>ElevenLabs</strong></a></td><td>语音音乐</td><td>ElevenLabs</td><td>声音克隆必须有相应授权，禁止冒充他人；额度及商用条款需核对</td></tr>
      <tr><td class="ty-num">AI-034</td><td><a href="https://suno.com/" target="_blank" rel="noopener noreferrer"><strong>Suno</strong></a></td><td>语音音乐</td><td>Suno</td><td>不保证输出具有排他版权，不仿冒歌手或使用未授权歌词</td></tr>
      <tr><td class="ty-num">AI-035</td><td><a href="https://www.udio.com/" target="_blank" rel="noopener noreferrer"><strong>Udio</strong></a></td><td>语音音乐</td><td>Udio</td><td>当前下载、分享及授权条件须逐项核实，不能照搬旧教程</td></tr>
      <tr><td class="ty-num">AI-036</td><td><a href="https://www.notion.com/" target="_blank" rel="noopener noreferrer"><strong>Notion AI</strong></a></td><td>办公翻译</td><td>Notion</td><td>成员权限、工作区数据和外部连接器须单独管理</td></tr>
      <tr><td class="ty-num">AI-037</td><td><a href="https://gamma.app/" target="_blank" rel="noopener noreferrer"><strong>Gamma</strong></a></td><td>办公翻译</td><td>Gamma</td><td>网页演示与 PPTX 可编辑性可能不同；不虚构统计数据</td></tr>
      <tr><td class="ty-num">AI-038</td><td><a href="https://www.deepl.com/" target="_blank" rel="noopener noreferrer"><strong>DeepL</strong></a></td><td>办公翻译</td><td>DeepL</td><td>敏感文档须核对数据处理及订阅条款；译文需人工复核</td></tr>
      <tr><td class="ty-num">AI-039</td><td><a href="https://www.grammarly.com/" target="_blank" rel="noopener noreferrer"><strong>Grammarly</strong></a></td><td>办公翻译</td><td>Grammarly</td><td>插件权限、数据处理及收费权益以当前条款为准</td></tr>
      <tr><td class="ty-num">AI-040</td><td><a href="https://ollama.com/" target="_blank" rel="noopener noreferrer"><strong>Ollama</strong></a></td><td>本地与自动化</td><td>Ollama</td><td>本地运行不等于所有扩展及请求均离线；模型许可及硬件需核对</td></tr>
      <tr><td class="ty-num">AI-041</td><td><a href="https://lmstudio.ai/" target="_blank" rel="noopener noreferrer"><strong>LM Studio</strong></a></td><td>本地与自动化</td><td>LM Studio</td><td>支持平台、架构及模型格式取决于版本；本地 API 不应未经授权暴露</td></tr>
      <tr><td class="ty-num">AI-042</td><td><a href="https://huggingface.co/" target="_blank" rel="noopener noreferrer"><strong>Hugging Face</strong></a></td><td>本地与自动化</td><td>Hugging Face</td><td>平台上有第三方上传内容，不代表全部经过官方安全审核</td></tr>
      <tr><td class="ty-num">AI-043</td><td><a href="https://openrouter.ai/" target="_blank" rel="noopener noreferrer"><strong>OpenRouter</strong></a></td><td>本地与自动化</td><td>OpenRouter</td><td>模型提供商、数据路由及政策变化需单独确认；不公开 API 密钥</td></tr>
      <tr><td class="ty-num">AI-044</td><td><a href="https://dify.ai/" target="_blank" rel="noopener noreferrer"><strong>Dify</strong></a></td><td>本地与自动化</td><td>Dify</td><td>自托管与云端服务条款不同；模型费用和数据访问不能忽略</td></tr>
      <tr><td class="ty-num">AI-045</td><td><a href="https://n8n.io/" target="_blank" rel="noopener noreferrer"><strong>n8n</strong></a></td><td>本地与自动化</td><td>n8n</td><td>自托管许可证与云端计费不同；不得自动发布未经审核文章或暴露凭据</td></tr>
    </tbody>
  </table>
</div>

## 三、AI 免费版 vs 付费版升级评估 5 问清单

准备为任何 AI 工具掏出每月或每年订阅费之前，先对照以下五个问题核查自己是否真的需要升级：

1. **你的任务是不是高频且稳定？**：如果一个月只用 3 次问答或改 2 段邮件，免费版轮换使用通常就够了，无需叠加多个月费订阅。
2. **你到底需要「对话额度」还是「API 调用」？**：做自动化脚本或接入代码编辑器时，按量 API 往往比固定月费会员更可控，但也需警惕死循环调用风险。
3. **输出是否需要商用或去水印？**：涉及对外投放、客户交付或出版素材，务必先核对当前付费档位的版权与免水印条款，不要凭旧帖子判断。
4. **隐私与合规边界是什么？**：未经授权的公司源码、合同、客户名单与私人身份资料，严禁上传至未签署数据保护条款的公共 AI 服务。
5. **网络条件是否已经核实？**：如需跨地区访问海外 AI 平台，请先参阅 [AI 与流媒体核查指南](/scenarios/ai/)，区分账号政策、地区限制与节点出口 IP 声誉。

<CommercialDisclosure />

## 四、常见问题（FAQ）

### 购买机场套餐是否就一定能使用 ChatGPT、Claude 或 Gemini？

不是。AI 工具的使用资格、订阅付费与网络代理服务完全独立，受平台支持地区政策、账号风控、年龄与账单条件共同约束。本站严禁承诺购买任意机场即可获得 AI 产品使用资格。

### 网页版 AI 订阅（如 ChatGPT Plus / Claude Pro）包含 API 额度吗？

通常不包含。在多数平台（如 OpenAI、Anthropic、DeepSeek 等）的计费体系中，网页对话订阅权益与开发者 API 调用余额是两套独立账本，购买前须在官方定价页分别确认。

### 为什么档案中的 Sora 被标为「历史档案」？

根据来源档案 AI-032 记录，Sora 已被标记为历史档案（引用 OpenAI 官方停服说明链接），本站严格保留其历史记录并禁止继续展示旧注册入口或承诺当前可用。

### 免费 AI 工具就等于可以免费商用、免水印且永久免费吗？

不是。免费版通常伴随模型降级、每日调用上限、水印或禁止商用限制，且平台可能随时调整额度政策；涉及商业发布前须核对对应版本的官方服务条款。

### 本地部署工具（如 Ollama、LM Studio）是否绝对零成本且完全离线？

并非绝对零成本。本地推理免除按量 API 费，但仍需承担电脑显卡/内存硬件成本与电力消耗；且扩展插件、模型下载与远程接入可能涉及联网请求，须分别核对。

### 这 45 份档案是否代表本站已完成 45 个产品的实测横评？

不是。45 份档案来自授权知识库整理，记录官方定位、入口与关键使用限制，当前实际账户实测状态均为「未实测」，不生成虚构速度或能力评分。

### 从哪里查看 AI 短剧与漫剧制作相关的垂直工具清单？

可进入本站垂直专题 /ai/short-drama/（完整收录 40 份短剧制作工具、六大制作环节与九步工作流），部分共有工具（如 ChatGPT、Claude、Gemini、Runway 等）复用同一研究实体口径。
