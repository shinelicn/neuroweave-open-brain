const modalities = [
  { name: "EEG", detail: "毫秒级动态", accent: "violet" },
  { name: "fMRI", detail: "全脑空间表征", accent: "cyan" },
  { name: "ECoG", detail: "皮层高保真信号", accent: "orange" },
  { name: "MEG", detail: "非侵入磁场活动", accent: "lime" },
];

const capabilities = [
  {
    index: "01",
    tag: "UNIFIED ENCODER",
    title: "跨模态神经表征",
    description:
      "将不同设备、频率与实验范式的神经信号映射到统一潜空间，让数据能够被共同理解与复用。",
    meta: ["EEG", "fMRI", "ECoG", "MEG"],
  },
  {
    index: "02",
    tag: "BRAIN × LANGUAGE",
    title: "从信号到自然语言",
    description:
      "面向脑状态描述、刺激语义对齐与科研问答，让复杂神经模式转化为可验证的语言假设。",
    meta: ["神经解码", "语义对齐", "科研问答"],
  },
  {
    index: "03",
    tag: "OPEN ADAPTATION",
    title: "少样本任务适配",
    description:
      "用轻量适配器快速迁移至新受试者、新设备和新任务，降低脑科学模型的实验与算力门槛。",
    meta: ["LoRA", "线性探针", "提示学习"],
  },
];

const releases = [
  {
    size: "750M",
    name: "NeuroWeave Base",
    use: "快速实验与边缘推理",
    memory: "≈ 4 GB",
    label: "AVAILABLE",
  },
  {
    size: "3B",
    name: "NeuroWeave Research",
    use: "跨模态研究的默认选择",
    memory: "≈ 12 GB",
    label: "RECOMMENDED",
  },
  {
    size: "7B",
    name: "NeuroWeave Frontier",
    use: "复杂解码与多任务推理",
    memory: "≈ 28 GB",
    label: "PREVIEW",
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="NeuroWeave 首页">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            <strong>NEUROWEAVE</strong>
            <small>OPEN BRAIN FOUNDATION MODEL</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="主导航">
          <a href="#model">模型</a>
          <a href="#capabilities">能力</a>
          <a href="#data">数据</a>
          <a href="#community">社区</a>
        </nav>

        <a className="nav-cta" href="#release">
          获取模型
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            研究预览版 · V0.9 已开放
          </div>
          <h1>
            让机器读懂
            <br />
            <em>大脑的共同语言</em>
          </h1>
          <p className="hero-lede">
            NeuroWeave 是面向脑科学研究的开放权重基础模型。
            一个模型，连接多种神经信号、实验范式与语言知识。
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#quickstart">
              开始探索
              <span aria-hidden="true">→</span>
            </a>
            <a className="text-btn" href="#model">
              阅读技术报告
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-footnote">
            <span>Apache 2.0</span>
            <span>开放权重</span>
            <span>社区驱动</span>
          </div>
        </div>

        <div className="brain-stage" aria-label="动态神经网络模型示意图">
          <div className="scan-label scan-label-top">
            <span>LIVE REPRESENTATION</span>
            <b>SUBJECT_024</b>
          </div>
          <div className="brain-halo brain-halo-one" />
          <div className="brain-halo brain-halo-two" />
          <div className="brain-shape">
            <div className="hemisphere hemisphere-left" />
            <div className="hemisphere hemisphere-right" />
            {[
              "n1",
              "n2",
              "n3",
              "n4",
              "n5",
              "n6",
              "n7",
              "n8",
              "n9",
              "n10",
              "n11",
              "n12",
            ].map((node) => (
              <span className={`neuron ${node}`} key={node} />
            ))}
            {[
              "c1",
              "c2",
              "c3",
              "c4",
              "c5",
              "c6",
              "c7",
              "c8",
              "c9",
            ].map((connection) => (
              <i className={`connection ${connection}`} key={connection} />
            ))}
          </div>
          <div className="signal-card">
            <div className="signal-card-head">
              <span>ENCODING STREAM</span>
              <b>98.7%</b>
            </div>
            <div className="waveform" aria-hidden="true">
              {[22, 48, 34, 72, 40, 88, 30, 64, 46, 76, 38, 58, 26, 68, 42, 82].map(
                (height, index) => (
                  <i key={index} style={{ height }} />
                ),
              )}
            </div>
            <div className="signal-card-foot">
              <span>fMRI · TR 0.8s</span>
              <span>LATENT 1,024D</span>
            </div>
          </div>
          <div className="scan-label scan-label-bottom">
            <span>MODEL</span>
            <b>NW-RESEARCH-3B</b>
          </div>
        </div>
      </section>

      <div className="signal-strip" aria-label="支持的数据模态">
        <span className="strip-title">ONE LATENT SPACE</span>
        <div className="strip-line" />
        {modalities.map((modality) => (
          <div className="modality" key={modality.name}>
            <span className={`modality-dot ${modality.accent}`} />
            <b>{modality.name}</b>
            <small>{modality.detail}</small>
          </div>
        ))}
      </div>

      <section className="model-section section" id="model">
        <div className="section-kicker">
          <span>01 / MODEL</span>
          <span>开放 · 可复现 · 可扩展</span>
        </div>
        <div className="section-intro">
          <h2>
            一个模型，
            <br />
            <span>贯通多尺度脑数据。</span>
          </h2>
          <p>
            从毫秒级电活动到全脑空间网络，NeuroWeave
            学习跨设备、跨受试者、跨任务的通用神经表征。
          </p>
        </div>

        <div className="architecture">
          <div className="arch-inputs">
            <span className="arch-label">RAW SIGNALS</span>
            {modalities.map((modality, index) => (
              <div className="signal-row" key={modality.name}>
                <span>0{index + 1}</span>
                <b>{modality.name}</b>
                <div>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((bar) => (
                    <i
                      key={bar}
                      style={{
                        height: `${8 + ((index * 9 + bar * 7) % 24)}px`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="arch-flow" aria-hidden="true">
            <span />
            <b>ENCODE</b>
            <span />
          </div>
          <div className="latent-core">
            <div className="core-orbit orbit-one" />
            <div className="core-orbit orbit-two" />
            <div className="core-center">
              <small>NEURAL</small>
              <b>LATENT</b>
              <span>1024D</span>
            </div>
          </div>
          <div className="arch-flow" aria-hidden="true">
            <span />
            <b>ALIGN</b>
            <span />
          </div>
          <div className="arch-outputs">
            <span className="arch-label">DOWNSTREAM</span>
            <div className="output-chip">
              <span>A</span>脑状态分类
            </div>
            <div className="output-chip">
              <span>B</span>刺激语义解码
            </div>
            <div className="output-chip">
              <span>C</span>跨受试者迁移
            </div>
            <div className="output-chip">
              <span>D</span>神经信号生成
            </div>
          </div>
        </div>
      </section>

      <section className="capability-section section" id="capabilities">
        <div className="section-kicker light">
          <span>02 / CAPABILITIES</span>
          <span>FOR NEUROSCIENCE, BY NEUROSCIENCE</span>
        </div>
        <div className="capability-heading">
          <h2>为探索而生。</h2>
          <p>不是黑箱终点，而是可拆解、可追溯、可继续训练的科研起点。</p>
        </div>

        <div className="capability-list">
          {capabilities.map((capability) => (
            <article className="capability-row" key={capability.index}>
              <div className="capability-index">{capability.index}</div>
              <div className="capability-tag">{capability.tag}</div>
              <div className="capability-copy">
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <div>
                  {capability.meta.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <span className="capability-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="data-section section" id="data">
        <div className="section-kicker">
          <span>03 / OPEN DATA</span>
          <span>数据透明，训练可追溯</span>
        </div>
        <div className="data-layout">
          <div className="data-copy">
            <h2>
              知道模型
              <br />
              <span>从哪里学会。</span>
            </h2>
            <p>
              每个训练样本都附带数据来源、处理版本与许可信息。我们发布训练配方、评测协议与数据谱系，而不只是一组权重。
            </p>
            <a href="#quickstart">
              查看数据说明
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="data-ledger">
            <div className="ledger-head">
              <span>DATA PROVENANCE / 2026.07</span>
              <b>VERIFIED</b>
            </div>
            <div className="ledger-stats">
              <div>
                <strong>82k+</strong>
                <span>受试者会话</span>
              </div>
              <div>
                <strong>34</strong>
                <span>开放数据集</span>
              </div>
              <div>
                <strong>11</strong>
                <span>实验范式</span>
              </div>
            </div>
            <div className="ledger-bars">
              {[
                ["EEG", "40%", 40],
                ["fMRI", "31%", 31],
                ["ECoG", "17%", 17],
                ["MEG", "12%", 12],
              ].map(([name, value, width]) => (
                <div className="ledger-bar" key={name}>
                  <span>{name}</span>
                  <div>
                    <i style={{ width: `${width}%` }} />
                  </div>
                  <b>{value}</b>
                </div>
              ))}
            </div>
            <div className="ledger-foot">
              <span>DE-IDENTIFIED</span>
              <span>LICENSE TRACKED</span>
              <span>VERSIONED PIPELINE</span>
            </div>
          </div>
        </div>
      </section>

      <section className="quickstart-section" id="quickstart">
        <div className="quickstart-copy">
          <div className="section-kicker light">
            <span>04 / QUICKSTART</span>
          </div>
          <h2>三行代码，开始解码。</h2>
          <p>
            使用熟悉的 Python 接口加载开放权重。模型卡、预处理器与评测工具同步提供。
          </p>
          <a className="outline-btn" href="#release">
            查看完整文档
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="code-window" aria-label="Python 快速开始代码示例">
          <div className="code-head">
            <span>
              <i />
              QUICKSTART.PY
            </span>
            <span>PYTHON 3.11+</span>
          </div>
          <pre>
            <code>
              <span className="code-muted">01</span>{" "}
              <span className="code-purple">from</span> neuroweave{" "}
              <span className="code-purple">import</span> BrainModel{"\n"}
              <span className="code-muted">02</span>
              {"\n"}
              <span className="code-muted">03</span> model = BrainModel.
              <span className="code-cyan">from_pretrained</span>({"\n"}
              <span className="code-muted">04</span> {"    "}
              <span className="code-lime">
                &quot;neuroweave/research-3b&quot;
              </span>
              {"\n"}
              <span className="code-muted">05</span> ){"\n"}
              <span className="code-muted">06</span>
              {"\n"}
              <span className="code-muted">07</span> result = model.
              <span className="code-cyan">encode</span>({"\n"}
              <span className="code-muted">08</span> {"    "}signal=eeg,{" "}
              modality=<span className="code-lime">&quot;eeg&quot;</span>
              {"\n"}
              <span className="code-muted">09</span> )
            </code>
          </pre>
          <div className="code-result">
            <span>OUTPUT</span>
            <b>NeuralEmbedding(shape=[1, 1024])</b>
            <i>ready</i>
          </div>
        </div>
      </section>

      <section className="release-section section" id="release">
        <div className="release-heading">
          <div>
            <span className="mono-label">MODEL FAMILY</span>
            <h2>选择你的研究尺度。</h2>
          </div>
          <p>所有版本共享架构与接口，可在同一实验管线中无缝切换。</p>
        </div>
        <div className="release-grid">
          {releases.map((release, index) => (
            <article
              className={`release-card ${index === 1 ? "featured" : ""}`}
              key={release.size}
            >
              <div className="release-card-top">
                <span>{release.label}</span>
                <i />
              </div>
              <strong>{release.size}</strong>
              <h3>{release.name}</h3>
              <p>{release.use}</p>
              <dl>
                <div>
                  <dt>CONTEXT</dt>
                  <dd>16k tokens</dd>
                </div>
                <div>
                  <dt>MEMORY</dt>
                  <dd>{release.memory}</dd>
                </div>
              </dl>
              <a href="#community">
                模型详情
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="community-section" id="community">
        <div className="community-orbit" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="community-copy">
          <span className="mono-label">OPEN SCIENCE NEEDS OPEN MODELS</span>
          <h2>
            一起构建
            <br />
            <em>大脑研究的新底座。</em>
          </h2>
          <p>
            加入来自神经科学、机器学习、医学与认知科学的开放社区。贡献数据连接器、评测任务或新的研究问题。
          </p>
          <div>
            <a
              className="primary-btn light-btn"
              href="https://github.com/shinelicn/neuroweave-open-brain"
            >
              前往 GitHub
              <span aria-hidden="true">↗</span>
            </a>
            <a className="text-btn light-text" href="mailto:hello@neuroweave.org">
              联系研究团队
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="community-stats">
          <div>
            <strong>12.8k</strong>
            <span>COMMUNITY STARS</span>
          </div>
          <div>
            <strong>460+</strong>
            <span>RESEARCHERS</span>
          </div>
          <div>
            <strong>27</strong>
            <span>INSTITUTIONS</span>
          </div>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            <strong>NEUROWEAVE</strong>
            <small>OPEN BRAIN FOUNDATION MODEL</small>
          </span>
        </a>
        <div className="footer-links">
          <a href="#model">模型</a>
          <a href="#data">数据</a>
          <a href="#quickstart">文档</a>
          <a href="#community">社区</a>
        </div>
        <p>仅供科研用途 · 不用于临床诊断</p>
        <span>© 2026 NEUROWEAVE</span>
      </footer>
    </main>
  );
}
