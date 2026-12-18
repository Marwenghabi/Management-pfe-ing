import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Alert } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import Editor from "../components/add-new-post/Editor";
import SidebarActions from "../components/add-new-post/SidebarActions";
import SidebarCategories from "../components/add-new-post/SidebarCategories";
import * as actions from "../actions/template";
import { DEFAULT_CATEGORIES, categoryLabel } from "../utils/templates";
import { t } from "../i18n";

const CreateTemplate = ({ location, history }) => {
  const dispatch = useDispatch();
  const { list, loaded, loading, error } = useSelector(state => state.Template);

  const editId = new URLSearchParams(location.search).get("id");
  const existing = editId ? list.find(t => t._id === editId) : null;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(DEFAULT_CATEGORIES[0]);
  const [published, setPublished] = useState(false);
  const [extraCategories, setExtraCategories] = useState([]);
  const [titleInvalid, setTitleInvalid] = useState(false);

  useEffect(() => {
    if (editId && !loaded) dispatch(actions.fetchAll());
  }, [editId, loaded, dispatch]);

  // Pré-remplit le formulaire quand le template à éditer est disponible, et le vide en création.
  useEffect(() => {
    if (existing) {
      setTitle(existing.title || "");
      setContent(existing.Description || "");
      setCategory(existing.category || DEFAULT_CATEGORIES[0]);
      setPublished(!!existing.published);
    } else if (!editId) {
      setTitle("");
      setContent("");
      setCategory(DEFAULT_CATEGORIES[0]);
      setPublished(false);
    }
    setTitleInvalid(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editId, existing && existing._id]);

  const categories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...extraCategories, category].filter(Boolean))
  );

  const submit = publish => {
    if (!title.trim()) {
      setTitleInvalid(true);
      return;
    }
    setTitleInvalid(false);
    const payload = {
      title: title.trim(),
      Description: content,
      category,
      published: publish ? true : published
    };
    const request = editId
      ? actions.update(editId, payload)
      : actions.create(payload);
    dispatch(request)
      .then(() => history.push("/admin/ManagerTemplate"))
      .catch(() => {});
  };

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle
          sm="6"
          title={editId ? t("create.editTitle") : t("create.title")}
          subtitle={t("create.subtitle")}
          className="text-sm-left"
        />
      </Row>

      {error && (
        <Alert theme="danger" className="mb-3">
          {error}
        </Alert>
      )}
      {editId && loaded && !existing && (
        <Alert theme="warning" className="mb-3">
          {t("create.gone")}
        </Alert>
      )}

      <Row>
        <Col lg="9" md="12">
          <Editor
            title={title}
            content={content}
            invalid={titleInvalid}
            onTitleChange={value => {
              setTitle(value);
              if (value.trim()) setTitleInvalid(false);
            }}
            onContentChange={setContent}
          />
        </Col>

        <Col lg="3" md="12">
          <SidebarActions
            busy={loading}
            published={published}
            isEdit={!!editId}
            onSave={() => submit(false)}
            onPublish={() => submit(true)}
          />
          <SidebarCategories
            categories={categories}
            labelOf={categoryLabel}
            selected={category}
            onSelect={setCategory}
            onAdd={name => {
              setExtraCategories(prev => (prev.includes(name) ? prev : [...prev, name]));
              setCategory(name);
            }}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default CreateTemplate;
