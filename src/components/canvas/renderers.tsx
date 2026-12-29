import type { CSSProperties, JSX } from "react";
import ImageGallery from "../editor/utils/ImageGallery";
import ImageSlider from "../editor/utils/ImageSlider";
import CodeEditor from "../editor/utils/codeEditor";
import { getLinkHref, getStoreLogoHref } from "../editor/utils/linkUtils";
import { FAKE_IMAGE_URL } from "../../data/data";
import type { CanvasComponent, ShapeType } from "../../types/types";
import { getShapePoints } from "../editor/utils/shape";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export type CanvasComponentType = CanvasComponent["type"];

export type ComponentOf<T extends CanvasComponentType> = Extract<
  CanvasComponent,
  { type: T }
>;

export function ButtonRenderer({
  component,
}: {
  component: ComponentOf<"button">;
}) {
  return (
    <button
      type="button"
      className="btn btn-primary w-100"
      disabled={component.props.disabled ?? false}
      style={{ ...component.contentStyle }}
    >
      {component.props.title}
    </button>
  );
}

export function ScrollToTopRenderer({
  component,
}: {
  component: ComponentOf<"scrollToTopButton">;
}) {
  return (
    <button
      type="button"
      className="btn btn-secondary rounded-circle"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      style={{ ...component.contentStyle }}
      disabled={component.props.disabled ?? false}
    >
      {component.props.title}
    </button>
  );
}

export function HeadingRenderer({
  component,
}: {
  component: ComponentOf<"heading">;
}) {
  const Tag = `h${component.props.level}` as keyof JSX.IntrinsicElements;

  const defaultFontSize =
    {
      1: "2.5rem",
      2: "2rem",
      3: "1.75rem",
      4: "1.5rem",
      5: "1.25rem",
      6: "1rem",
    }[component.props.level] ?? "1rem";

  return (
    <Tag
      style={{
        margin: 0,
        padding: 0,
        fontFamily: "inherit",
        fontSize: defaultFontSize,
        fontWeight: 700,
        lineHeight: 1.2,
        wordBreak: "break-word",
        ...component.contentStyle,
      }}
    >
      {component.props.text || "제목을 입력하세요"}
    </Tag>
  );
}

export function TextareaRenderer({
  component,
}: {
  component: ComponentOf<"textarea">;
}) {
  return (
    <textarea
      value={component.props.value ?? ""}
      placeholder={component.props.placeholder ?? "내용을 입력하세요."}
      disabled={component.props.disabled ?? false}
      rows={1}
      readOnly
      tabIndex={-1}
      ref={(element) => {
        if (!element) return;

        element.style.height = "auto";
        element.style.height = `${element.scrollHeight}px`;
      }}
      style={{
        display: "block",
        boxSizing: "border-box",
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
        resize: "none",

        fontFamily: "inherit",
        fontSize: "inherit",
        fontWeight: "inherit",
        fontStyle: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit",
        color: "inherit",

        border: "none",
        wordBreak: "break-word",

        ...component.contentStyle,

        pointerEvents: "none",
      }}
    />
  );
}

export function QuillRenderer({
  component,
}: {
  component: ComponentOf<"quill">;
}) {
  function isQuillEmpty(value: string) {
    return (
      value
        .replace(/<br\s*\/?>/gi, "")
        .replace(/<\/p>/gi, "")
        .replace(/<\/div>/gi, "")
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/gi, " ")
        .replace(/\u00A0/g, " ")
        .trim().length === 0
    );
  }

  const isEmpty = isQuillEmpty(component.props.value ?? "");

  return (
    <>
      <style>{`
        .quill-renderer p,
        .quill-renderer blockquote,
        .quill-renderer ul,
        .quill-renderer ol {
          margin: 0;
        }
    `}</style>
      <div
        className="quill-renderer"
        style={{
          pointerEvents: "none",
          wordBreak: "break-word",
          ...component.contentStyle,
        }}
        dangerouslySetInnerHTML={{
          __html: isEmpty
            ? `<span style="color:#6c757d">${
                component.props.placeholder || "본문을 입력하세요."
              }</span>`
            : component.props.value,
        }}
      />
    </>
  );
}

export function ImageRenderer({
  component,
}: {
  component: ComponentOf<"image">;
}) {
  const imageUrl = component.props.urls?.[0];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 0,
        overflow: "hidden",
        ...component.contentStyle,
      }}
    >
      {imageUrl ? (
        <img
          src={imageUrl || FAKE_IMAGE_URL}
          alt=""
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "fill",
            display: "block",
          }}
        />
      ) : (
        <div className="text-secondary">이미지 없음</div>
      )}
    </div>
  );
}

export function StoreLogoRenderer({
  component,
}: {
  component: ComponentOf<"storeLogo">;
}) {
  const { logoUrl, text, homeUrl } = component.props;

  return (
    <a
      href={getStoreLogoHref(homeUrl)}
      aria-label={`${text || "쇼핑몰"} 홈으로 이동`}
      onClick={(event) => {
        // 디자인 편집 중에는 페이지 이동 방지
        if (
          event.currentTarget.closest(
            '[data-builder-canvas][data-preview-mode="false"]',
          )
        ) {
          event.preventDefault();
        }
      }}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        color: "inherit",
        fontSize: 24,
        fontWeight: 700,
        ...component.contentStyle,
      }}
    >
      {logoUrl?.trim() ? (
        <img
          src={logoUrl.trim()}
          alt={text || "쇼핑몰 로고"}
          draggable={false}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      ) : (
        <span>{text || "SHOP LOGO"}</span>
      )}
    </a>
  );
}

export function ImageGalleryRenderer({
  component,
}: {
  component: ComponentOf<"imageGallery">;
}) {
  return <ImageGallery component={component} />;
}

export function ImageSliderRenderer({
  component,
}: {
  component: ComponentOf<"imageSlider">;
}) {
  return <ImageSlider component={component} />;
}

export function ImageSwiperSliderRenderer({
  component,
}: {
  component: ComponentOf<"imageSwiperSlider">;
}) {
  const {
    urls = [],
    autoplay = true,
    interval = 3000,
    showArrows = true,
    showDots = true,
    loop = true,
  } = component.props;

  const slideUrls = urls.map((url) => url.trim()).filter(Boolean);
  const count = slideUrls.length;
  const canLoop = loop && count > 1;
  const canAutoplay = autoplay && count > 1;

  if (count === 0) {
    return (
      <div
        className="d-flex align-items-center justify-content-center bg-light text-secondary"
        style={{
          width: "100%",
          height: "100%",
          minHeight: 200,
        }}
      >
        슬라이드 이미지 없음
      </div>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minWidth: 0,
        overflow: "hidden",
        ...component.contentStyle,
      }}
    >
      <Swiper
        key={[count, canLoop, canAutoplay, interval, showArrows, showDots].join(
          "-",
        )}
        modules={[Navigation, Pagination, Autoplay, A11y]}
        slidesPerView={1}
        slidesPerGroup={1}
        spaceBetween={0}
        speed={500}
        loop={canLoop}
        navigation={showArrows && count > 1}
        pagination={
          showDots && count > 1
            ? {
                clickable: true,
              }
            : false
        }
        autoplay={
          canAutoplay
            ? {
                delay: Math.max(interval, 500),
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        grabCursor={count > 1}
        allowTouchMove={count > 1}
        watchOverflow
        observer
        observeParents
        style={
          {
            width: "100%",
            height: "100%",
            minWidth: 0,
            "--swiper-navigation-color": "#ffffff",
            "--swiper-pagination-color": "#ffffff",
            "--swiper-navigation-size": "28px",
          } as CSSProperties
        }
      >
        {slideUrls.map((url, index) => (
          <SwiperSlide
            key={`${url}-${index}`}
            style={{
              width: "100%",
              height: "100%",
            }}
          >
            <img
              src={url}
              alt={`슬라이드 이미지 ${index + 1}`}
              draggable={false}
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                userSelect: "none",
                pointerEvents: "none",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export function VideoRenderer({
  component,
}: {
  component: ComponentOf<"video">;
}) {
  const src = component.props.src;

  if (!src) {
    return (
      <div
        className="
          text-secondary
          border
          rounded
          d-flex
          align-items-center
          justify-content-center
        "
        style={{
          width: "100%",
          minHeight: 180,
          ...component.contentStyle,
        }}
      >
        동영상 없음
      </div>
    );
  }

  return (
    <video
      src={src}
      controls={component.props.controls ?? true}
      autoPlay={component.props.autoplay ?? true}
      muted={component.props.muted ?? false}
      loop={component.props.loop ?? false}
      playsInline
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        minHeight: 180,
        objectFit: "contain",
        ...component.contentStyle,
      }}
    />
  );
}

export function LinkRenderer({
  component,
}: {
  component: ComponentOf<"link">;
}) {
  const href = getLinkHref(component);

  const openNewWindow =
    component.props.linkType === "url" && component.props.newWindow;

  return (
    <a
      href={href}
      target={openNewWindow ? "_blank" : undefined}
      rel={openNewWindow ? "noopener noreferrer" : undefined}
      style={{
        display: "inline-block",
        pointerEvents: component.props.disabled ? "none" : "auto",
        opacity: component.props.disabled ? 0.5 : 1,
        ...component.contentStyle,
      }}
    >
      {component.props.title || component.props.value || "링크"}
    </a>
  );
}

export function DividerRenderer({
  component,
}: {
  component: ComponentOf<"divider">;
}) {
  return (
    <hr
      style={{
        width: "100%",
        margin: 0,
        border: 0,

        borderTop: `${component.props.thickness ?? 3}px ${
          component.props.lineStyle ?? "solid"
        } ${component.props.color ?? "#dee2e6"}`,

        ...component.contentStyle,
      }}
    />
  );
}

export function SpacerRenderer({
  component,
}: {
  component: ComponentOf<"spacer">;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: component.props.height ?? 32,
        minHeight: component.props.height ?? 32,
        ...component.contentStyle,
      }}
    />
  );
}

export function CodeEditorRenderer({
  component,
}: {
  component: ComponentOf<"codeEditor">;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minWidth: 0,
        overflow: "hidden",
        ...component.contentStyle,
        backgroundColor: "#1f2329",
      }}
    >
      <CodeEditor
        data={String(component.props.value ?? "")}
        setData={() => {}}
        language={component.props.language}
        height="100%"
        readOnly
      />
    </div>
  );
}

export function InputRenderer({
  component,
}: {
  component: ComponentOf<"input">;
}) {
  const valueBinding = component.stateBindings?.find(
    (binding) => binding.target === "value",
  );

  return (
    <input
      type={component.props.inputType ?? "text"}
      {...(valueBinding
        ? {
            value: component.props.value ?? "",
            readOnly: true,
          }
        : {
            defaultValue: component.props.value ?? "",
          })}
      placeholder={component.props.placeholder}
      name={component.props.name}
      style={{ ...component.contentStyle }}
      disabled={component.props.disabled}
    />
  );
}

export function SelectRenderer({
  component,
}: {
  component: ComponentOf<"select">;
}) {
  const options = (component.props.options ?? "")
    .split("\n")
    .map((value) => value.trim())
    .filter(Boolean);

  return (
    <select
      defaultValue={component.props.value ?? ""}
      name={component.props.name ?? ""}
      disabled={component.props.disabled ?? false}
      className="form-select"
      style={{
        width: "100%",
        ...component.contentStyle,
      }}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export function CheckboxRenderer({
  component,
}: {
  component: ComponentOf<"checkbox">;
}) {
  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        ...component.contentStyle,
      }}
    >
      <input
        type="checkbox"
        defaultChecked={component.props.checked ?? false}
        name={component.props.name ?? ""}
        value={component.props.value ?? "on"}
        disabled={component.props.disabled ?? false}
      />

      <span>{component.props.label}</span>
    </label>
  );
}

export function RadioRenderer({
  component,
}: {
  component: ComponentOf<"radio">;
}) {
  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        ...component.contentStyle,
      }}
    >
      <input
        type="radio"
        defaultChecked={component.props.checked ?? false}
        name={component.props.name ?? ""}
        value={component.props.value ?? "on"}
        disabled={component.props.disabled ?? false}
      />

      <span>{component.props.label}</span>
    </label>
  );
}

export function ShapeRenderer({
  component,
}: {
  component: ComponentOf<"shape">;
}) {
  const { shapeType, fill, stroke, strokeWidth, content, fontSize } =
    component.props;

  const common = {
    fill,
    stroke,
    strokeWidth,
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        ...component.contentStyle,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        {shapeType === "rectangle" && (
          <rect x="1" y="1" width="98" height="98" {...common} />
        )}

        {shapeType === "rounded" && (
          <rect
            x="1"
            y="1"
            width="98"
            height="98"
            rx="12"
            ry="12"
            {...common}
          />
        )}

        {shapeType === "ellipse" && (
          <ellipse cx="50" cy="50" rx="49" ry="49" {...common} />
        )}

        {!["rectangle", "rounded", "ellipse"].includes(
          shapeType as ShapeType,
        ) && (
          <polygon
            points={getShapePoints(shapeType as ShapeType)}
            {...common}
          />
        )}
      </svg>

      <div
        className="ql-editor"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 12,
          overflow: "hidden",
          background: "transparent",
          fontSize: fontSize ?? 16,
          textAlign: "center",
        }}
        dangerouslySetInnerHTML={{
          __html: content ?? "",
        }}
      />
    </div>
  );
}

export function YouTubeRenderer({
  component,
}: {
  component: ComponentOf<"youtube">;
}) {
  const { url, autoplay, loop } = component.props;

  function getYoutubeId(value: string): string | null {
    try {
      const parsed = new URL(value.trim());
      const host = parsed.hostname.replace(/^www\./, "");
      let id: string | null = null;

      if (host === "youtu.be") {
        id = parsed.pathname.split("/")[1];
      } else if (host === "youtube.com" || host === "m.youtube.com") {
        id = parsed.searchParams.get("v");

        if (!id && /^\/(shorts|embed|live)\//.test(parsed.pathname)) {
          id = parsed.pathname.split("/")[2];
        }
      }

      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    } catch {
      return null;
    }
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        ...component.contentStyle,
      }}
    >
      <iframe
        src={`https://www.youtube.com/embed/${getYoutubeId(url)}?autoplay=${autoplay ? 1 : 0}&loop=${loop ? 1 : 0}`}
        title={`유튜브 ${url}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        loading="lazy"
        width="100%"
        height="100%"
      />
    </div>
  );
}
