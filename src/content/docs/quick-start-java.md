# Java 快速开始

把 OpenDataLoader PDF 作为 JVM 依赖或 CLI 集成。需要完整 JVM 控制权，或要在现有 Java 服务中嵌入 PDF 解析时，使用核心 Java 库。

## 环境要求

- 系统 `PATH` 中可用的 Java 11+

```bash
java -version
```

## 依赖（Maven）

```xml
<dependency>
  <groupId>org.opendataloader</groupId>
  <artifactId>opendataloader-pdf-core</artifactId>
  <version>1.11.0</version>
</dependency>

<repositories>
  <repository>
    <snapshots>
      <enabled>true</enabled>
    </snapshots>
    <id>vera-dev</id>
    <name>Vera development</name>
    <url>https://artifactory.openpreservation.org/artifactory/vera-dev</url>
  </repository>
</repositories>
```

最新版本见 [Maven Central](https://search.maven.org/artifact/org.opendataloader/opendataloader-pdf-core)。Gradle 与 Maven 示例项目位于 [opendataloader-pdf-examples](https://github.com/opendataloader-project/opendataloader-pdf-examples)。

## 处理 PDF

```java
import org.opendataloader.pdf.api.Config;
import org.opendataloader.pdf.api.OpenDataLoaderPDF;

public class Sample {
    public static void main(String[] args) throws Exception {
        Config config = new Config();
        config.setOutputFolder("path/to/output");
        config.setGeneratePDF(true);
        config.setGenerateMarkdown(true);
        config.setGenerateHtml(true);

        try {
            // 在一次 JVM 调用中处理多个文件
            for (String pdf : new String[]{"report.pdf", "contract.pdf"}) {
                OpenDataLoaderPDF.processFile(pdf, config);
            }
        } finally {
            // 释放内部线程池；在应用退出时调用一次，不要在批次之间调用
            OpenDataLoaderPDF.shutdown();
        }
    }
}
```

> **性能提示**：在同一个 JVM 会话中处理所有文件。每次 `processFile()` 都会复用已初始化的运行时，因此批量处理数百个文件比分别启动进程快得多。

所有 `Config` 选项见 [Config Javadoc](https://javadoc.io/doc/org.opendataloader/opendataloader-pdf-core/latest/org/opendataloader/pdf/api/Config.html)。

### CLI 用法

从 [releases 页面](https://github.com/opendataloader-project/opendataloader-pdf/releases) 下载 CLI JAR，在一条命令中传入多个文件或目录：

```bash
# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
java -jar opendataloader-pdf-cli-<VERSION>.jar \
  file1.pdf file2.pdf folder/ \
  -o output/ \
  -f json,html,pdf,markdown
```

## API 文档

完整 Javadoc 发布在 [javadoc.io](https://javadoc.io/doc/org.opendataloader/opendataloader-pdf-core/latest/)。

## 下一步

- 输出字段说明：[JSON 架构](#/docs/json-schema)
- 命令行参数：[CLI 选项](#/docs/cli-options)
