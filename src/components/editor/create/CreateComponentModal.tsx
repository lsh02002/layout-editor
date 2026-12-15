import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import {
  type ComponentRegistry,
  type RegistryComponentType,
} from "../registry/componentRegistry";
import { useEditorConfig } from "../../../context/usehooks";
import RegistryFieldsCreateForm from "./fields/RegistryFieldsCreateForm";
import TemplatePreviewListPanel from "../librarypanel/TemplatePreviewListPanel";
import type { TemplateItem } from "../../../types/types";

type Props = {
  open: boolean;
  newType: RegistryComponentType;
  setNewType: (type: RegistryComponentType) => void;
  newComponentName: string;
  setNewComponentName: Dispatch<SetStateAction<string>>;
  newProps: Record<string, unknown>;
  setNewProps: Dispatch<SetStateAction<Record<string, unknown>>>;
  onClose: () => void;
  onCreate: () => void;
  onInsertTemplate: (template: TemplateItem) => void;
};

function CreateComponentModal({
  open,
  newType,
  setNewType,
  newComponentName,
  setNewComponentName,
  newProps,
  setNewProps,
  onClose,
  onCreate,
  onInsertTemplate,
}: Props) {
  const { components: componentRegistry } = useEditorConfig();

  const [activeTab, setActiveTab] = useState<"component" | "template">(
    "component",
  );
  const [templateFiles, setTemplateFiles] = useState<
    { name: string; data: TemplateItem }[]
  >([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(
    null,
  );
  const selectedTemplate = templateFiles.find(
    ({ data }) => data.id === selectedTemplateId,
  )?.data;

  const componentEntries = Object.entries(componentRegistry) as [
    RegistryComponentType,
    ComponentRegistry[RegistryComponentType],
  ][];

  if (!open) {
    return null;
  }

  return (
    <>
      <div
        className="modal fade show"
        style={{
          display: "block",
          zIndex: 1055,
        }}
        tabIndex={-1}
      >
        <div
          className="
            modal-dialog            
            modal-dialog-scrollable
          "
        >
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">컴포넌트 추가</h5>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>
            <div className="px-3 pt-3">
              <div className="btn-group w-100">
                <button
                  type="button"
                  className={`btn ${
                    activeTab === "component"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => setActiveTab("component")}
                >
                  직접 생성
                </button>

                <button
                  type="button"
                  className={`btn ${
                    activeTab === "template"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => setActiveTab("template")}
                >
                  템플릿 선택
                </button>
              </div>
            </div>
            <div className="modal-body">
              {activeTab === "component" ? (
                <>
                  <div className="mb-3">
                    <label className="form-label">타입</label>
                    <select
                      className="form-select"
                      value={newType}
                      onChange={(event) => {
                        const type = event.target
                          .value as RegistryComponentType;
                        setNewType(type);
                      }}
                    >
                      {componentEntries.map(([type, definition]) => (
                        <option key={type} value={type}>
                          {definition.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">컴포넌트명</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newComponentName}
                      onChange={(event) =>
                        setNewComponentName(event.target.value)
                      }
                    />
                  </div>
                  <RegistryFieldsCreateForm
                    componentRegistry={componentRegistry}
                    type={newType}
                    value={newProps}
                    onChange={setNewProps}
                  />
                </>
              ) : (
                <TemplatePreviewListPanel
                  templateFiles={templateFiles}
                  setTemplateFiles={setTemplateFiles}
                  selectedTemplateId={selectedTemplateId}
                  setSelectedTemplateId={setSelectedTemplateId}
                />
              )}
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                취소
              </button>

              {activeTab === "component" ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onCreate}
                >
                  새로 만들기
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!selectedTemplate}
                  onClick={() => {
                    if (!selectedTemplate) return;

                    onInsertTemplate(selectedTemplate);
                  }}
                >
                  선택한 템플릿 추가
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div
        className="modal-backdrop fade show"
        style={{
          zIndex: 1050,
        }}
        onClick={onClose}
      />
    </>
  );
}

export default CreateComponentModal;
