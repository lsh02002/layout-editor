import { createElement } from "react";
import {
  AlertCircle,
  AlignLeft,
  ArrowUpToLine,
  Badge,
  Box,
  Code2,
  Heading1,
  IdCard,
  ImageIcon,
  Images,
  Link2,
  Minus,
  MousePointerClick,
  MoveVertical,
  PlaySquare,
  ShapesIcon,
  Store,
  TextQuote,
} from "lucide-react";
import { z } from "zod";
import LayoutEditor from "./components/editor/LayoutEditor";
import { FAKE_IMAGE_SLIDER_URLS, FAKE_IMAGE_URL } from "./data/data";
import RegistryFieldsEditor, {
  ImageEditor,
  ImageGalleryEditor,
  ImageSliderEditor,
  VideoEditor,
} from "./components/editor/edit/componentEditors";
import {
  ButtonRenderer,
  CheckboxRenderer,
  CodeEditorRenderer,
  DividerRenderer,
  HeadingRenderer,
  ImageGalleryRenderer,
  ImageRenderer,
  ImageSliderRenderer,
  ImageSwiperSliderRenderer,
  InputRenderer,
  LinkRenderer,
  QuillRenderer,
  RadioRenderer,
  ScrollToTopRenderer,
  SelectRenderer,
  ShapeRenderer,
  SpacerRenderer,
  StoreLogoRenderer,
  TextareaRenderer,
  VideoRenderer,
  YouTubeRenderer,
} from "./components/canvas/renderers";
import {
  exportAlertHtml,
  exportBadgeHtml,
  exportButtonHtml,
  exportCardHtml,
  exportCheckboxHtml,
  exportCodeEditorHtml,
  exportContainerHtml,
  exportDividerHtml,
  exportFlexHtml,
  exportFormHtml,
  exportGridHtml,
  exportHeadingHtml,
  exportImageGalleryHtml,
  exportImageHtml,
  exportImageSliderHtml,
  exportInputHtml,
  exportLinkHtml,
  exportQuillHtml,
  exportRadioHtml,
  exportScrollToTopHtml,
  exportSelectHtml,
  exportShapeHtml,
  exportSpacerHtml,
  exportStoreLogoHtml,
  exportTextareaHtml,
  exportVideoHtml,
  exportYouTubeHtml,
} from "./components/editor/utils/htmlexport/htmlExporters";
import type { EditorConfig } from "./components/editor/registry/componentRegistry";
import type { AlertVariant, BadgeVariant } from "./types/types";

const config = {
  components: {
    container: {
      label: "Container",
      description: "컴포넌트를 묶는 영역(기존 호환용)",
      icon: Box,
      supportsDisabled: false,
      propsSchema: z.object({
        direction: z.enum(["row", "column"]).optional(),
        gap: z.number().finite().optional(),
        justifyContent: z
          .enum([
            "flex-start",
            "center",
            "flex-end",
            "space-between",
            "space-around",
            "space-evenly",
          ])
          .optional(),
        alignItems: z
          .enum(["stretch", "flex-start", "center", "flex-end"])
          .optional(),
        maxWidth: z.number().finite().positive().optional(),
      }),
      fields: {
        direction: {
          type: "radio",
          label: "배치 방향",
          options: [
            { label: "가로", value: "row" },
            { label: "세로", value: "column" },
          ],
        },
        gap: {
          type: "number",
          label: "간격",
          min: 0,
        },
        justifyContent: {
          type: "select",
          label: "가로 정렬",
          options: [
            { label: "Start", value: "flex-start" },
            { label: "Center", value: "center" },
            { label: "End", value: "flex-end" },
            { label: "Space Between", value: "space-between" },
            { label: "Space Around", value: "space-around" },
            { label: "Space Evenly", value: "space-evenly" },
          ],
        },
        alignItems: {
          type: "select",
          label: "세로 정렬",
          options: [
            { label: "Stretch", value: "stretch" },
            { label: "Start", value: "flex-start" },
            { label: "Center", value: "center" },
            { label: "End", value: "flex-end" },
          ],
        },
        maxWidth: {
          type: "number",
          label: "최대 너비",
          min: 1,
        },
      },
      defaultProps: {
        direction: "column",
        gap: 0,
        justifyContent: "space-between",
        alignItems: "stretch",
        maxWidth: undefined,
      },
      createComponent: (id, props) => ({
        id,
        name: "Container",
        type: "container" as const,
        order: 0,
        props,
        style: {
          width: "100%",
          minHeight: 20,
        },
        children: [],
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      getSearchText: (component) => {
        if (component.type !== "container") {
          return "";
        }
        return "container 컨테이너";
      },
      exportHtml: exportContainerHtml,
    },

    grid: {
      label: "Grid",
      description: "Grid 레이아웃",
      icon: Box,
      supportsDisabled: false,

      propsSchema: z.object({
        columns: z.number().int().min(1).optional(),
        gap: z.number().finite().min(0).optional(),
      }),

      fields: {
        columns: {
          type: "number",
          label: "열 개수",
          min: 1,
          max: 12,
        },
        gap: {
          type: "number",
          label: "간격",
          min: 0,
        },
      },

      defaultProps: {
        columns: 2,
        gap: 8,
      },

      createComponent: (id, props) => ({
        id,
        name: "Grid",
        type: "grid" as const,
        order: 0,
        props,
        style: {
          width: "100%",
          minHeight: 20,
        },
        children: [],
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      getSearchText: (component) => {
        if (component.type !== "grid") {
          return "";
        }

        return [
          "grid",
          "그리드",
          "레이아웃",
          component.name,
          `${component.props.columns ?? 2} columns`,
        ]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "grid") {
          return "";
        }

        return component.name?.trim() || "Grid";
      },

      exportHtml: exportGridHtml,
    },

    flex: {
      label: "Flex",
      description: "Flex 레이아웃",
      icon: Box,
      supportsDisabled: false,

      propsSchema: z.object({
        direction: z.enum(["row", "column"]).optional(),

        gap: z.number().finite().min(0).optional(),

        justifyContent: z
          .enum([
            "flex-start",
            "center",
            "flex-end",
            "space-between",
            "space-around",
            "space-evenly",
          ])
          .optional(),

        alignItems: z
          .enum(["flex-start", "center", "flex-end", "stretch"])
          .optional(),
      }),

      fields: {
        direction: {
          type: "radio",
          label: "방향",
          options: [
            {
              label: "가로",
              value: "row",
            },
            {
              label: "세로",
              value: "column",
            },
          ],
        },

        gap: {
          type: "number",
          label: "간격",
          min: 0,
        },

        justifyContent: {
          type: "select",
          label: "주축 정렬",
          options: [
            {
              label: "Start",
              value: "flex-start",
            },
            {
              label: "Center",
              value: "center",
            },
            {
              label: "End",
              value: "flex-end",
            },
            {
              label: "Space Between",
              value: "space-between",
            },
            {
              label: "Space Around",
              value: "space-around",
            },
            {
              label: "Space Evenly",
              value: "space-evenly",
            },
          ],
        },

        alignItems: {
          type: "select",
          label: "교차축 정렬",
          options: [
            {
              label: "Stretch",
              value: "stretch",
            },
            {
              label: "Start",
              value: "flex-start",
            },
            {
              label: "Center",
              value: "center",
            },
            {
              label: "End",
              value: "flex-end",
            },
          ],
        },
      },

      defaultProps: {
        direction: "row",
        gap: 8,
        justifyContent: "flex-start",
        alignItems: "stretch",
      },

      createComponent: (id, props) => ({
        id,
        name: "Flex",
        type: "flex" as const,
        order: 0,
        props,
        style: {
          width: "100%",
          minHeight: 20,
        },
        children: [],
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      getSearchText: (component) => {
        if (component.type !== "flex") {
          return "";
        }

        return [
          "flex",
          "플렉스",
          "레이아웃",
          component.name,
          component.props.direction,
        ]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "flex") {
          return "";
        }

        return component.name?.trim() || "Flex";
      },

      exportHtml: exportFlexHtml,
    },

    form: {
      label: "Form",
      description: "폼 컨테이너",
      icon: Box,
      supportsDisabled: false,

      propsSchema: z.object({
        direction: z.enum(["row", "column"]).optional(),

        gap: z.number().finite().min(0).optional(),

        justifyContent: z
          .enum([
            "flex-start",
            "center",
            "flex-end",
            "space-between",
            "space-around",
            "space-evenly",
          ])
          .optional(),

        alignItems: z
          .enum(["stretch", "flex-start", "center", "flex-end"])
          .optional(),

        action: z.string().optional(),

        method: z.enum(["get", "post"]).optional(),
      }),

      fields: {
        direction: {
          type: "radio",
          label: "배치 방향",
          options: [
            {
              label: "가로",
              value: "row",
            },
            {
              label: "세로",
              value: "column",
            },
          ],
        },

        gap: {
          type: "number",
          label: "간격",
          min: 0,
        },

        justifyContent: {
          type: "select",
          label: "정렬",
          options: [
            {
              label: "Start",
              value: "flex-start",
            },
            {
              label: "Center",
              value: "center",
            },
            {
              label: "End",
              value: "flex-end",
            },
            {
              label: "Space Between",
              value: "space-between",
            },
          ],
        },

        alignItems: {
          type: "select",
          label: "세로 정렬",
          options: [
            {
              label: "Stretch",
              value: "stretch",
            },
            {
              label: "Start",
              value: "flex-start",
            },
            {
              label: "Center",
              value: "center",
            },
            {
              label: "End",
              value: "flex-end",
            },
          ],
        },

        action: {
          type: "text",
          label: "Action URL",
          placeholder: "/api/contact",
        },

        method: {
          type: "select",
          label: "Method",
          options: [
            {
              label: "POST",
              value: "post",
            },
            {
              label: "GET",
              value: "get",
            },
          ],
        },
      },

      defaultProps: {
        direction: "column",
        gap: 8,
        justifyContent: "flex-start",
        alignItems: "stretch",
        action: "",
        method: "post",
      },

      createComponent: (id, props) => ({
        id,
        name: "Form",
        type: "form" as const,
        order: 0,
        props,

        style: {
          width: "100%",
          minHeight: 20,
        },

        children: [],
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      getSearchText: () => "form 폼 입력 양식",

      getDisplayName: (component) => {
        if (component.type !== "form") {
          return "";
        }

        return component.name?.trim() || "Form";
      },

      exportHtml: exportFormHtml,
    },

    storeLogo: {
      label: "Store Logo",
      description: "쇼핑몰 로고",
      icon: Store,

      supportsDisabled: false,

      propsSchema: z.object({
        logoUrl: z.string(),
        text: z.string(),
        homeUrl: z.string(),
      }),

      fields: {
        logoUrl: {
          type: "text",
          label: "로고 이미지 URL",
          placeholder: "https://example.com/logo.png",
        },

        text: {
          type: "text",
          label: "쇼핑몰 이름",
          placeholder: "SHOP LOGO",
        },

        homeUrl: {
          type: "text",
          label: "홈페이지 이동 주소",
          placeholder: "/",
        },
      },

      defaultProps: {
        logoUrl: "",
        text: "SHOP LOGO",
        homeUrl: "",
      },

      createComponent: (id, props) => ({
        id,
        name: "Store Logo",
        type: "storeLogo" as const,
        order: 0,
        props,

        layout: {
          widthMode: "fixed",
          width: 160,
          widthUnit: "px",

          heightMode: "fixed",
          height: 48,
          heightUnit: "px",
        },

        style: {},

        contentStyle: {
          fontSize: 24,
          fontWeight: 700,
          color: "#212529",
        },
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      canvas: (component) => {
        if (component.type !== "storeLogo") {
          return null;
        }

        return createElement(StoreLogoRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "storeLogo") {
          return "";
        }

        return [
          component.name,
          component.props.text,
          "storeLogo",
          "logo",
          "쇼핑몰",
          "로고",
        ].join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "storeLogo") {
          return "";
        }

        return component.name?.trim() || "Store Logo";
      },

      exportHtml: exportStoreLogoHtml,
    },

    heading: {
      label: "Heading",
      description: "제목 텍스트",
      icon: Heading1,
      supportsDisabled: false,
      propsSchema: z.object({
        text: z.string(),
        level: z.union([
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
          z.literal(6),
        ]),
      }),

      fields: {
        text: {
          type: "text",
          label: "제목",
          placeholder: "제목을 입력하세요",
        },
        level: {
          type: "select",
          label: "Heading Level",
          options: [
            { label: "H1", value: 1 },
            { label: "H2", value: 2 },
            { label: "H3", value: 3 },
            { label: "H4", value: 4 },
            { label: "H5", value: 5 },
            { label: "H6", value: 6 },
          ],
        },
      },

      defaultProps: {
        text: "Heading",
        level: 2,
      },

      createComponent: (id, props) => ({
        id,
        name: "Heading",
        type: "heading" as const,
        order: 0,
        props,
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "heading") {
          return null;
        }

        return createElement(HeadingRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "heading") {
          return "";
        }

        return [
          component.props.text,
          `h${component.props.level}`,
          "heading",
          "제목",
        ]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "heading") {
          return "";
        }

        return (
          component.props.text?.trim() || component.name?.trim() || "Heading"
        );
      },

      exportHtml: exportHeadingHtml,
    },

    textarea: {
      label: "TextArea",
      description: "일반 텍스트",
      icon: AlignLeft,
      supportsDisabled: true,
      propsSchema: z.object({
        value: z.string(),
        rows: z.number().int().positive().optional(),
        placeholder: z.string().optional(),
        disabled: z.boolean().optional(),
      }),

      fields: {
        value: {
          type: "textarea",
          label: "내용",
          placeholder: "내용을 입력하세요.",
        },
        rows: {
          type: "number",
          label: "행 수",
          min: 1,
        },
        placeholder: {
          type: "text",
          label: "Placeholder",
          placeholder: "내용을 입력하세요.",
        },
        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },
      defaultProps: {
        value: "",
        rows: 3,
        placeholder: "내용을 입력하세요.",
        disabled: false,
      },
      createComponent: (id, props) => ({
        id,
        name: "Textarea",
        type: "textarea" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "textarea") {
          return null;
        }

        return createElement(TextareaRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "textarea") {
          return "";
        }

        return [component.props.value, component.props.placeholder]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "textarea") {
          return "";
        }

        return (
          component.props.value?.trim() ||
          component.name?.trim() ||
          component.props.placeholder?.trim() ||
          "TextArea"
        );
      },

      exportHtml: exportTextareaHtml,
    },

    quill: {
      label: "Quill",
      description: "리치 텍스트",
      icon: TextQuote,
      supportsDisabled: true,
      propsSchema: z.object({
        value: z.string(),
        placeholder: z.string().optional(),
        disabled: z.boolean().optional(),
      }),

      fields: {
        value: {
          type: "quill",
          label: "내용",
          placeholder: "본문을 입력하세요.",
        },
        placeholder: {
          type: "text",
          label: "Placeholder",
          placeholder: "본문을 입력하세요.",
        },
        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },
      defaultProps: {
        value: "",
        placeholder: "본문을 입력하세요.",
        disabled: false,
      },
      createComponent: (id, props) => ({
        id,
        name: "RichText",
        type: "quill" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "quill") {
          return null;
        }

        return createElement(QuillRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "quill") {
          return "";
        }

        return [
          component.props.value
            ?.replace(/<[^>]*>/g, " ")
            .replace(/\s+/g, " ")
            .trim(),
          component.props.placeholder,
        ]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "quill") {
          return "";
        }

        const text = component.props.value
          ?.replace(/<[^>]*>/g, " ")
          .replace(/\s+/g, " ")
          .trim();

        return (
          text ||
          component.name?.trim() ||
          component.props.placeholder?.trim() ||
          "Quill"
        );
      },

      exportHtml: exportQuillHtml,
    },

    button: {
      label: "Button",
      description: "버튼",
      icon: MousePointerClick,
      supportsDisabled: true,
      propsSchema: z.object({
        title: z.string(),
        disabled: z.boolean().optional(),
        action: z.object({
          type: z.enum(["none", "submit", "reset", "navigate", "scrollToTop"]),
          payload: z.string().nullable().optional(),
        }),
      }),
      fields: {
        title: {
          type: "text",
          label: "버튼명",
          placeholder: "버튼",
        },
        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },
      defaultProps: {
        title: "버튼",
        disabled: false,
        action: {
          type: "none",
          payload: null,
        },
      },
      createComponent: (id, props) => ({
        id,
        name: "Button",
        type: "button" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "button") {
          return null;
        }

        return createElement(ButtonRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "button") {
          return "";
        }

        return component.props.title ?? "";
      },

      getDisplayName: (component) => {
        if (component.type !== "button") {
          return "";
        }

        return (
          component.props.title?.trim() || component.name?.trim() || "Button"
        );
      },

      exportHtml: exportButtonHtml,
    },

    scrollToTopButton: {
      label: "ScrollToTop",
      description: "페이지 상단 이동 버튼",
      icon: ArrowUpToLine,
      supportsDisabled: true,
      maxInstances: 1,
      propsSchema: z.object({
        title: z.string(),
        disabled: z.boolean().optional(),
        action: z.object({
          type: z.enum(["scrollToTop"]),
          payload: z.string().nullable().optional(),
        }),
      }),

      fields: {
        title: {
          type: "text",
          label: "버튼명",
          placeholder: "↑",
        },
        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },
      defaultProps: {
        title: "↑",
        disabled: false,
        action: {
          type: "scrollToTop",
          payload: null,
        },
      },
      createComponent: (id, props) => ({
        id,
        name: "ScrollToTopButton",
        type: "scrollToTopButton" as const,
        order: 0,
        props,
        style: {
          position: "fixed",
          width: "50px",
          height: "50px",
          right: "10px",
          bottom: "10px",
          zIndex: 1400,
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "scrollToTopButton") {
          return null;
        }

        return createElement(ScrollToTopRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "scrollToTopButton") {
          return "";
        }

        return [component.props.title, "scrollToTop", "scroll top", "맨위로"]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "scrollToTopButton") {
          return "";
        }

        return (
          component.props.title?.trim() ||
          component.name?.trim() ||
          "ScrollToTop"
        );
      },

      exportHtml: exportScrollToTopHtml,
    },

    image: {
      label: "Image",
      description: "이미지",
      icon: ImageIcon,
      supportsDisabled: true,
      propsSchema: z.object({
        urls: z
          .array(z.string())
          .max(1, "Image 컴포넌트는 이미지 1개만 허용됩니다."),
        maxCount: z.number().int().positive().optional(),
        disabled: z.boolean().optional(),
      }),
      fields: {
        urls: {
          type: "text",
          label: "이미지 URL",
          placeholder: "https://example.com/image.jpg",
        },
        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },
      defaultProps: {
        urls: [FAKE_IMAGE_URL],
        maxCount: 1,
        disabled: false,
      },
      createComponent: (id, props) => ({
        id,
        name: "Image",
        type: "image" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),
      editor: (context) => createElement(ImageEditor, context),
      canvas: (component) => {
        if (component.type !== "image") {
          return null;
        }
        return createElement(ImageRenderer, {
          component,
        });
      },
      getSearchText: (component) => {
        if (component.type !== "image") {
          return "";
        }
        return "image 이미지";
      },
      exportHtml: exportImageHtml,
    },

    imageGallery: {
      label: "Image Gallery",
      description: "여러 이미지를 갤러리로 표시",
      icon: Images,
      supportsDisabled: true,
      propsSchema: z.object({
        urls: z.array(z.string()),
        columns: z.number().int().positive().optional(),
        gap: z.number().finite().nonnegative().optional(),
        objectFit: z.enum(["cover", "contain", "fill"]).optional(),
        borderRadius: z.number().finite().nonnegative().optional(),
      }),
      fields: {
        columns: {
          type: "number",
          label: "열 개수",
          min: 1,
        },
        gap: {
          type: "number",
          label: "간격",
          min: 0,
        },
        objectFit: {
          type: "select",
          label: "이미지 맞춤",
          options: [
            { label: "Cover", value: "cover" },
            { label: "Contain", value: "contain" },
            { label: "Fill", value: "fill" },
          ],
        },
        borderRadius: {
          type: "number",
          label: "둥근 모서리",
          min: 0,
        },
      },
      defaultProps: {
        urls: FAKE_IMAGE_SLIDER_URLS,
        columns: 3,
        gap: 8,
        objectFit: "cover",
        borderRadius: 8,
      },
      createComponent: (id, props) => ({
        id,
        name: "ImageGallery",
        type: "imageGallery" as const,
        order: 0,
        props,
        layout: {
          widthMode: "fill",
          heightMode: "auto",
        },
        style: {
          width: "100%",
        },
      }),
      editor: (context) => createElement(ImageGalleryEditor, context),
      canvas: (component) => {
        if (component.type !== "imageGallery") {
          return null;
        }
        return createElement(ImageGalleryRenderer, {
          component,
        });
      },
      getSearchText: (component) => {
        if (component.type !== "imageGallery") {
          return "";
        }
        return ["image gallery", "gallery", "이미지 갤러리", "갤러리"].join(
          " ",
        );
      },
      exportHtml: exportImageGalleryHtml,
    },

    imageSlider: {
      label: "Image Slider",
      description: "여러 이미지를 슬라이드",
      icon: Images,
      supportsDisabled: true,
      propsSchema: z.object({
        urls: z.array(z.string()),
        autoplay: z.boolean().optional(),
        interval: z.number().finite().positive().optional(),
        showArrows: z.boolean().optional(),
        showDots: z.boolean().optional(),
        loop: z.boolean().optional(),
      }),
      fields: {
        autoplay: {
          type: "checkbox",
          label: "자동 재생",
        },
        interval: {
          type: "number",
          label: "재생 간격",
          min: 100,
        },
        showArrows: {
          type: "checkbox",
          label: "화살표 표시",
        },
        showDots: {
          type: "checkbox",
          label: "인디케이터 표시",
        },
        loop: {
          type: "checkbox",
          label: "반복 재생",
        },
      },
      defaultProps: {
        urls: FAKE_IMAGE_SLIDER_URLS,
        autoplay: true,
        interval: 3000,
        showArrows: true,
        showDots: true,
        loop: true,
      },
      createComponent: (id, props) => ({
        id,
        name: "ImageSlider",
        type: "imageSlider" as const,
        order: 0,
        props,
        layout: {
          widthMode: "fill",
          heightMode: "fixed",
          height: 320,
        },
        style: {
          width: "100%",
        },
      }),
      editor: (context) => createElement(ImageSliderEditor, context),
      canvas: (component) => {
        if (component.type !== "imageSlider") {
          return null;
        }
        return createElement(ImageSliderRenderer, {
          component,
        });
      },
      getSearchText: (component) => {
        if (component.type !== "imageSlider") {
          return "";
        }
        return [
          "image slider",
          "slider",
          "carousel",
          "이미지 슬라이더",
          "슬라이더",
        ].join(" ");
      },
      exportHtml: exportImageSliderHtml,
    },

    imageSwiperSlider: {
      label: "Image Swiper Slider",
      description: "터치 및 드래그를 지원하는 이미지 슬라이더",
      icon: Images,
      supportsDisabled: true,

      propsSchema: z.object({
        urls: z.array(z.string()),
        autoplay: z.boolean().optional(),
        interval: z.number().finite().positive().optional(),
        showArrows: z.boolean().optional(),
        showDots: z.boolean().optional(),
        loop: z.boolean().optional(),
      }),

      fields: {
        autoplay: {
          type: "checkbox",
          label: "자동 재생",
        },

        interval: {
          type: "number",
          label: "재생 간격(ms)",
          min: 500,
        },

        showArrows: {
          type: "checkbox",
          label: "화살표 표시",
        },

        showDots: {
          type: "checkbox",
          label: "인디케이터 표시",
        },

        loop: {
          type: "checkbox",
          label: "반복 재생",
        },
      },

      defaultProps: {
        urls: [...FAKE_IMAGE_SLIDER_URLS],
        autoplay: true,
        interval: 3000,
        showArrows: true,
        showDots: true,
        loop: true,
      },

      createComponent: (id, props) => ({
        id,
        name: "Image Swiper Slider",
        type: "imageSwiperSlider" as const,
        order: 0,
        props,

        layout: {
          widthMode: "fill",
          heightMode: "fixed",
          height: 320,
        },

        style: {
          width: "100%",
        },

        contentStyle: {},
      }),

      editor: (context) => createElement(ImageSliderEditor, context),

      canvas: (component) => {
        if (component.type !== "imageSwiperSlider") {
          return null;
        }

        return createElement(ImageSwiperSliderRenderer, { component });
      },

      getSearchText: (component) => {
        if (component.type !== "imageSwiperSlider") {
          return "";
        }

        return [
          component.name,
          ...component.props.urls,
          "swiper",
          "slider",
          "carousel",
          "이미지",
          "스와이퍼",
          "슬라이더",
        ].join(" ");
      },

      exportHtml: exportImageSliderHtml,
    },

    video: {
      label: "Video",
      description: "동영상",
      icon: PlaySquare,
      supportsDisabled: true,
      propsSchema: z.object({
        src: z.string(),
        controls: z.boolean().optional(),
        autoplay: z.boolean().optional(),
        muted: z.boolean().optional(),
        loop: z.boolean().optional(),
      }),
      fields: {
        src: {
          type: "text",
          label: "동영상 URL",
          placeholder: "https://example.com/video.mp4",
        },
        controls: {
          type: "checkbox",
          label: "컨트롤 표시",
        },
        autoplay: {
          type: "checkbox",
          label: "자동 재생",
        },
        muted: {
          type: "checkbox",
          label: "음소거",
        },
        loop: {
          type: "checkbox",
          label: "반복 재생",
        },
      },
      defaultProps: {
        src: "",
        controls: true,
        autoplay: false,
        muted: false,
        loop: false,
      },
      createComponent: (id, props) => ({
        id,
        name: "Video",
        type: "video" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
        contentStyle: {
          width: "100%",
          borderRadius: 8,
        },
      }),
      editor: (context) => createElement(VideoEditor, context),
      canvas: (component) => {
        if (component.type !== "video") {
          return null;
        }
        return createElement(VideoRenderer, {
          component,
        });
      },
      getSearchText: (component) => {
        if (component.type !== "video") {
          return "";
        }
        return [component.props.src, "video", "동영상", "영상"]
          .filter(Boolean)
          .join(" ");
      },
      exportHtml: exportVideoHtml,
    },

    youtube: {
      label: "YouTube",
      description: "유튜브 영상을 페이지에 삽입합니다.",
      icon: PlaySquare,
      supportsDisabled: true,

      propsSchema: z.object({
        url: z.string(),
        autoplay: z.boolean().optional(),
        loop: z.boolean().optional(),
      }),

      fields: {
        url: {
          type: "text",
          label: "동영상 URL",
          placeholder: "https://www.youtube.com/watch?v=...",
        },
        autoplay: {
          type: "checkbox",
          label: "자동 재생",
        },
        loop: {
          type: "checkbox",
          label: "반복 재생",
        },
      },

      defaultProps: {
        url: "",
        autoplay: false,
        loop: false,
      },

      createComponent: (id, props) => ({
        id,
        name: "YouTube",
        type: "youtube" as const,
        order: 0,
        props,
        contentStyle: {
          width: "100%",
          borderRadius: 8,
        },
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      canvas: (component) => {
        if (component.type !== "youtube") {
          return null;
        }

        return createElement(YouTubeRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "youtube") {
          return "";
        }

        return [component.name, component.props.url, "youtube", "유튜브"]
          .filter(Boolean)
          .join(" ");
      },

      exportHtml: exportYouTubeHtml,
    },

    link: {
      label: "Link",
      description: "링크",
      icon: Link2,
      supportsDisabled: true,
      propsSchema: z.object({
        title: z.string(),
        linkType: z.enum(["url", "email", "tel"]),
        value: z.string(),
        newWindow: z.boolean().optional(),
        disabled: z.boolean().optional(),
      }),

      fields: {
        title: {
          type: "text",
          label: "표시할 텍스트",
          placeholder: "링크",
        },
        linkType: {
          type: "select",
          label: "링크 종류",
          options: [
            { label: "Url", value: "url" },
            { label: "Email", value: "email" },
            { label: "Tel", value: "tel" },
          ],
        },
        value: {
          type: "text",
          label: "URL",
          placeholder: "https://example.com",
        },
        newWindow: {
          type: "checkbox",
          label: "새 창에서 열기",
        },
        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },
      defaultProps: {
        title: "링크",
        linkType: "url",
        value: "",
        newWindow: false,
        disabled: false,
      },
      createComponent: (id, props) => ({
        id,
        name: "Link",
        type: "link" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
        contentStyle: {
          color: "#0d6efd",
          textDecoration: "underline",
          cursor: "pointer",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "link") {
          return null;
        }

        return createElement(LinkRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "link") {
          return "";
        }

        return [
          component.props.title,
          component.props.value,
          component.props.linkType,
          "link",
          "링크",
        ]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "link") {
          return "";
        }

        return (
          component.props.value?.trim() ||
          component.props.title?.trim() ||
          component.name?.trim() ||
          "Link"
        );
      },

      exportHtml: exportLinkHtml,
    },

    divider: {
      label: "Divider",
      description: "구분선",
      icon: Minus,
      supportsDisabled: false,
      propsSchema: z.object({
        thickness: z.number().finite().positive().optional(),
        color: z.string().optional(),
        lineStyle: z.enum(["solid", "dashed", "dotted"]).optional(),
      }),
      fields: {
        thickness: {
          type: "number",
          label: "두께",
          min: 1,
        },
        color: {
          type: "text",
          label: "색상",
          placeholder: "#dee2e6",
        },
        lineStyle: {
          type: "select",
          label: "선 스타일",
          options: [
            { label: "Solid", value: "solid" },
            { label: "Dashed", value: "dashed" },
            { label: "Dotted", value: "dotted" },
          ],
        },
      },
      defaultProps: {
        thickness: 3,
        color: "#dee2e6",
        lineStyle: "solid",
      },
      createComponent: (id, props) => ({
        id,
        name: "Divider",
        type: "divider" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "divider") {
          return null;
        }
        return createElement(DividerRenderer, {
          component,
        });
      },
      getSearchText: (component) => {
        if (component.type !== "divider") {
          return "";
        }
        return "divider 구분선 선";
      },
      exportHtml: exportDividerHtml,
    },

    spacer: {
      label: "Spacer",
      description: "여백",
      icon: MoveVertical,
      supportsDisabled: false,
      propsSchema: z.object({
        height: z.number().finite().nonnegative(),
      }),
      fields: {
        height: {
          type: "number",
          label: "높이",
          min: 0,
        },
      },
      defaultProps: {
        height: 32,
      },
      createComponent: (id, props) => ({
        id,
        name: "Spacer",
        type: "spacer" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "spacer") {
          return null;
        }
        return createElement(SpacerRenderer, {
          component,
        });
      },
      getSearchText: (component) => {
        if (component.type !== "spacer") {
          return "";
        }
        return "spacer 여백 공백";
      },
      exportHtml: exportSpacerHtml,
    },

    codeEditor: {
      label: "Highlighter",
      description: "코드 편집기",
      icon: Code2,
      supportsDisabled: true,
      propsSchema: z.object({
        value: z.string(),
        language: z.enum(["css", "html", "javascript", "typescript", "json"]),
        readOnly: z.boolean().optional(),
      }),
      fields: {
        value: {
          type: "code",
          label: "초기 코드",
          placeholder: "코드를 입력하세요",
        },
        language: {
          type: "select",
          label: "언어",
          options: [
            { label: "JavaScript", value: "javascript" },
            { label: "TypeScript", value: "typescript" },
            { label: "HTML", value: "html" },
            { label: "CSS", value: "css" },
            { label: "JSON", value: "json" },
          ],
        },
        readOnly: {
          type: "checkbox",
          label: "읽기 전용",
        },
      },
      defaultProps: {
        value: `const hello = "Hello World";\n\nconsole.log(hello);`,
        language: "javascript",
        readOnly: false,
      },
      createComponent: (id, props) => ({
        id,
        name: "CodeEditor",
        type: "codeEditor" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
        contentStyle: {
          width: "100%",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "codeEditor") {
          return null;
        }
        return createElement(CodeEditorRenderer, {
          component,
        });
      },
      getSearchText: (component) => {
        if (component.type !== "codeEditor") {
          return "";
        }
        return [
          component.props.value,
          component.props.language,
          "code editor",
          "code",
          "코드",
          "하이라이터",
        ]
          .filter(Boolean)
          .join(" ");
      },
      exportHtml: exportCodeEditorHtml,
    },

    input: {
      label: "Input",
      description: "입력 필드",
      icon: AlignLeft,
      supportsDisabled: true,

      propsSchema: z.object({
        value: z.string(),
        inputType: z
          .enum(["text", "email", "password", "number", "tel", "url"])
          .optional(),

        placeholder: z.string().optional(),
        name: z.string().optional(),
        disabled: z.boolean().optional(),
      }),

      fields: {
        value: {
          type: "text",
          label: "기본값",
        },

        inputType: {
          type: "select",
          label: "Input Type",
          options: [
            { label: "Text", value: "text" },
            { label: "Email", value: "email" },
            { label: "Password", value: "password" },
            { label: "Number", value: "number" },
            { label: "Tel", value: "tel" },
            { label: "URL", value: "url" },
          ],
        },

        placeholder: {
          type: "text",
          label: "Placeholder",
        },

        name: {
          type: "text",
          label: "Name",
        },

        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },

      defaultProps: {
        value: "",
        inputType: "text",
        placeholder: "입력하세요.",
        name: "",
        disabled: false,
      },

      createComponent: (id, props) => ({
        id,
        name: "Input",
        type: "input" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      canvas: (component) => {
        if (component.type !== "input") {
          return null;
        }

        return createElement(InputRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "input") {
          return "";
        }

        return [
          component.props.value,
          component.props.placeholder,
          component.props.name,
          "input",
          "입력",
        ]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "input") {
          return "";
        }

        return (
          component.props.name?.trim() ||
          component.props.placeholder?.trim() ||
          component.name?.trim() ||
          "Input"
        );
      },

      exportHtml: exportInputHtml,
    },

    select: {
      label: "Select",
      description: "선택 박스",
      icon: MoveVertical,
      supportsDisabled: true,

      propsSchema: z.object({
        value: z.string(),
        options: z.string(),
        name: z.string().optional(),
        disabled: z.boolean().optional(),
      }),

      fields: {
        value: {
          type: "text",
          label: "선택값",
        },

        options: {
          type: "textarea",
          label: "옵션",
          placeholder: "서울\n부산\n대구",
        },

        name: {
          type: "text",
          label: "Name",
        },

        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },

      defaultProps: {
        value: "",
        options: "옵션 1\n옵션 2\n옵션 3",
        name: "",
        disabled: false,
      },

      createComponent: (id, props) => ({
        id,
        name: "Select",
        type: "select" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      canvas: (component) => {
        if (component.type !== "select") {
          return null;
        }

        return createElement(SelectRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "select") {
          return "";
        }

        return [component.props.options, component.props.name, "select", "선택"]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "select") {
          return "";
        }

        return (
          component.props.name?.trim() || component.name?.trim() || "Select"
        );
      },

      exportHtml: exportSelectHtml,
    },

    checkbox: {
      label: "Checkbox",
      description: "체크박스",
      icon: MousePointerClick,
      supportsDisabled: true,

      propsSchema: z.object({
        label: z.string(),
        checked: z.boolean().optional(),
        name: z.string().optional(),
        value: z.string().optional(),
        disabled: z.boolean().optional(),
      }),

      fields: {
        label: {
          type: "text",
          label: "Label",
        },

        checked: {
          type: "checkbox",
          label: "기본 체크",
        },

        name: {
          type: "text",
          label: "Name",
        },

        value: {
          type: "text",
          label: "Value",
        },

        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },

      defaultProps: {
        label: "체크박스",
        checked: false,
        name: "",
        value: "on",
        disabled: false,
      },

      createComponent: (id, props) => ({
        id,
        name: "Checkbox",
        type: "checkbox" as const,
        order: 0,
        props,
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      canvas: (component) => {
        if (component.type !== "checkbox") {
          return null;
        }

        return createElement(CheckboxRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "checkbox") {
          return "";
        }

        return [
          component.props.label,
          component.props.name,
          "checkbox",
          "체크박스",
        ]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "checkbox") {
          return "";
        }

        return (
          component.props.label?.trim() || component.name?.trim() || "Checkbox"
        );
      },

      exportHtml: exportCheckboxHtml,
    },

    radio: {
      label: "Radio",
      description: "라디오 버튼",
      icon: Badge,
      supportsDisabled: true,

      propsSchema: z.object({
        label: z.string(),
        checked: z.boolean().optional(),
        name: z.string().optional(),
        value: z.string().optional(),
        disabled: z.boolean().optional(),
      }),

      fields: {
        label: {
          type: "text",
          label: "Label",
        },

        checked: {
          type: "checkbox",
          label: "기본 선택",
        },

        name: {
          type: "text",
          label: "Group Name",
        },

        value: {
          type: "text",
          label: "Value",
        },

        disabled: {
          type: "checkbox",
          label: "비활성화",
        },
      },

      defaultProps: {
        label: "라디오",
        checked: false,
        name: "radio-group",
        value: "option",
        disabled: false,
      },

      createComponent: (id, props) => ({
        id,
        name: "Radio",
        type: "radio" as const,
        order: 0,
        props,
      }),

      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),

      canvas: (component) => {
        if (component.type !== "radio") {
          return null;
        }

        return createElement(RadioRenderer, {
          component,
        });
      },

      getSearchText: (component) => {
        if (component.type !== "radio") {
          return "";
        }

        return [component.props.label, component.props.name, "radio", "라디오"]
          .filter(Boolean)
          .join(" ");
      },

      getDisplayName: (component) => {
        if (component.type !== "radio") {
          return "";
        }

        return (
          component.props.label?.trim() || component.name?.trim() || "Radio"
        );
      },

      exportHtml: exportRadioHtml,
    },

    card: {
      label: "Card",
      description: "카드",
      icon: IdCard,
      supportsDisabled: false,
      propsSchema: z.object({
        title: z.string(),
        content: z.string(),
      }),
      fields: {
        title: {
          type: "text",
          label: "제목",
          placeholder: "카드 제목",
        },
        content: {
          type: "textarea",
          label: "내용",
          placeholder: "카드 내용을 입력하세요.",
        },
      },
      defaultProps: {
        title: "Card Title",
        content: "Card Content",
      },
      createComponent: (id, props) => ({
        id,
        name: "Card",
        type: "card" as const,
        order: 0,
        props,
        style: {
          width: "100%",
          padding: 16,
          border: "1px solid #dee2e6",
          borderRadius: 8,
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),
      canvas: (component) => {
        const props = component.props as {
          title: string;
          content: string;
        };
        return createElement(
          "div",
          { style: { ...component.contentStyle } },
          createElement(
            "h3",
            {
              style: {
                margin: "0 0 8px",
              },
            },
            props.title,
          ),
          createElement("div", null, props.content),
        );
      },
      getSearchText: (component) => {
        const props = component.props as {
          title: string;
          content: string;
        };
        return [props.title, props.content, "card", "카드"]
          .filter(Boolean)
          .join(" ");
      },
      getDisplayName: (component) => {
        const props = component.props as {
          title: string;
        };
        return props.title?.trim() || component.name?.trim() || "Card";
      },
      exportHtml: exportCardHtml,
    },

    badge: {
      label: "Badge",
      description: "배지",
      icon: Badge,
      supportsDisabled: false,
      propsSchema: z.object({
        text: z.string(),
        variant: z.enum([
          "primary",
          "secondary",
          "success",
          "danger",
          "warning",
          "info",
          "light",
          "dark",
        ] as BadgeVariant[]),
      }),
      fields: {
        text: {
          type: "text",
          label: "텍스트",
          placeholder: "Badge",
        },
        variant: {
          type: "select",
          label: "스타일",
          options: [
            { label: "Primary", value: "primary" },
            { label: "Secondary", value: "secondary" },
            { label: "Success", value: "success" },
            { label: "Danger", value: "danger" },
            { label: "Warning", value: "warning" },
            { label: "Info", value: "info" },
            { label: "Light", value: "light" },
            { label: "Dark", value: "dark" },
          ],
        },
      },
      defaultProps: {
        text: "Badge",
        variant: "primary",
      },
      createComponent: (id, props) => ({
        id,
        name: "Badge",
        type: "badge" as const,
        order: 0,
        props,
        style: {
          display: "inline-block",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),
      canvas: (component) => {
        const props = component.props as {
          text: string;
          variant: BadgeVariant;
        };
        return createElement(
          "span",
          {
            style: {
              display: "inline-block",
              padding: "4px 8px",
              borderRadius: 4,
              background:
                props.variant === "primary"
                  ? "#0d6efd"
                  : props.variant === "secondary"
                    ? "#6c757d"
                    : props.variant === "success"
                      ? "#198754"
                      : props.variant === "danger"
                        ? "#dc3545"
                        : props.variant === "warning"
                          ? "#ffc107"
                          : props.variant === "info"
                            ? "#0dcaf0"
                            : props.variant === "light"
                              ? "#f8f9fa"
                              : "#212529",
              color:
                props.variant === "warning" || props.variant === "light"
                  ? "#000"
                  : "#fff",
              ...component.contentStyle,
            },
          },
          props.text,
        );
      },
      getSearchText: (component) => {
        const props = component.props as {
          text: string;
          variant: BadgeVariant;
        };
        return [props.text, props.variant, "badge", "배지"]
          .filter(Boolean)
          .join(" ");
      },
      getDisplayName: (component) => {
        const props = component.props as {
          text: string;
        };
        return props.text?.trim() || component.name?.trim() || "Badge";
      },
      exportHtml: exportBadgeHtml,
    },

    alert: {
      label: "Alert",
      description: "알림 메시지",
      icon: AlertCircle,
      supportsDisabled: false,
      propsSchema: z.object({
        message: z.string(),
        variant: z.enum([
          "primary",
          "secondary",
          "success",
          "danger",
          "warning",
          "info",
          "light",
          "dark",
        ] as AlertVariant[]),
        dismissible: z.boolean(),
      }),
      fields: {
        message: {
          type: "textarea",
          label: "메시지",
          placeholder: "알림 메시지를 입력하세요.",
        },
        variant: {
          type: "select",
          label: "타입",
          options: [
            { label: "Primary", value: "primary" },
            { label: "Secondary", value: "secondary" },
            { label: "Success", value: "success" },
            { label: "Danger", value: "danger" },
            { label: "Warning", value: "warning" },
            { label: "Info", value: "info" },
            { label: "Light", value: "light" },
            { label: "Dark", value: "dark" },
          ],
        },
        dismissible: {
          type: "checkbox",
          label: "닫기 버튼 표시",
        },
      },
      defaultProps: {
        message: "알림 메시지입니다.",
        variant: "info",
        dismissible: true,
      },
      createComponent: (id, props) => ({
        id,
        name: "Alert",
        type: "alert" as const,
        order: 0,
        props,
        style: {
          width: "100%",
        },
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, {
          ...context,
          fields,
        }),
      canvas: (component) => {
        const props = component.props as {
          message: string;
          variant: AlertVariant;

          dismissible: boolean;
        };
        const background =
          props.variant === "primary"
            ? "#0d6efd"
            : props.variant === "secondary"
              ? "#6c757d"
              : props.variant === "success"
                ? "#d1e7dd"
                : props.variant === "danger"
                  ? "#f8d7da"
                  : props.variant === "warning"
                    ? "#fff3cd"
                    : props.variant === "info"
                      ? "#cff4fc"
                      : props.variant === "light"
                        ? "#f8f9fa"
                        : "#212529";
        const color =
          props.variant === "primary"
            ? "#fff"
            : props.variant === "secondary"
              ? "#fff"
              : props.variant === "success"
                ? "#0f5132"
                : props.variant === "danger"
                  ? "#842029"
                  : props.variant === "warning"
                    ? "#664d03"
                    : props.variant === "info"
                      ? "#055160"
                      : props.variant === "light"
                        ? "#000"
                        : "#fff";

        return createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              padding: "12px 16px",
              borderRadius: 6,
              background,
              color,
              ...component.contentStyle,
            },
          },
          createElement("span", null, props.message),
          props.dismissible
            ? createElement(
                "span",
                {
                  style: {
                    fontSize: 18,
                    fontWeight: 700,
                    cursor: "pointer",
                  },
                },
                "×",
              )
            : null,
        );
      },
      getSearchText: (component) => {
        const props = component.props as {
          message: string;
          variant: AlertVariant;
        };
        return [props.message, props.variant, "alert", "알림"]
          .filter(Boolean)
          .join(" ");
      },
      getDisplayName: (component) => {
        const props = component.props as {
          message: string;
        };
        return props.message?.trim() || component.name?.trim() || "Alert";
      },
      exportHtml: exportAlertHtml,
    },
    shape: {
      label: "Shape",
      description: "도형 모양",
      icon: ShapesIcon,
      supportsDisabled: true,
      propsSchema: z.object({
        shapeType: z.enum([
          "rectangle",
          "rounded",
          "ellipse",
          "triangle",
          "diamond",
          "pentagon",
          "hexagon",
          "star",
          "arrow-right",
          "chevron",
          "parallelogram",
        ]),
        fill: z.string().optional(),
        stroke: z.string().optional(),
        strokeWidth: z.number().optional(),
        content: z.string().optional(),
        fontSize: z.number().optional(),
      }),
      fields: {
        shapeType: {
          type: "select",
          label: "Shape",
          options: [
            {
              label: "Rectangle",
              value: "rectangle",
            },
            {
              label: "Rounded",
              value: "rounded",
            },
            {
              label: "Ellipse",
              value: "ellipse",
            },
            {
              label: "Triangle",
              value: "triangle",
            },
            {
              label: "Diamond",
              value: "diamond",
            },
            {
              label: "Pentagon",
              value: "pentagon",
            },
            {
              label: "Hexagon",
              value: "hexagon",
            },
            {
              label: "Star",
              value: "star",
            },
            {
              label: "Arrow Right",
              value: "arrow-right",
            },
            {
              label: "Chevron",
              value: "chevron",
            },
            {
              label: "Parallelogram",
              value: "parallelogram",
            },
          ],
        },
        content: {
          type: "quill",
          label: "Content",
          placeholder: "텍스트를 입력하세요",
        },
        fontSize: {
          type: "number",
          label: "Font Size",
          min: 6,
          max: 100,
        },
        fill: {
          type: "color",
          label: "Fill",
        },
        stroke: {
          type: "color",
          label: "Stroke",
        },
        strokeWidth: {
          type: "number",
          label: "Stroke Width",
          min: 0,
          max: 20,
        },
      },
      defaultProps: {
        shapeType: "rectangle",
        fill: "#6f42c1",
        stroke: "#4c2889",
        strokeWidth: 2,
        content: "",
        fontSize: 16,
      },
      createComponent: (id, props) => ({
        id,
        type: "shape",
        name: "Shape",
        order: 0,
        props,
        layout: {
          widthMode: "fixed",
          heightMode: "fixed",
          width: 160,
          height: 100,
        },
        style: {},
      }),
      editor: (context, fields) =>
        createElement(RegistryFieldsEditor, { ...context, fields }),
      canvas: (component) => {
        if (component.type !== "shape") {
          return null;
        }
        return createElement(ShapeRenderer, { component });
      },
      exportHtml: exportShapeHtml,
    },
  } satisfies EditorConfig["components"],
} satisfies EditorConfig;

function App() {
  return <LayoutEditor config={config} />;
}

export default App;
