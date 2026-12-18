import React from "react";
import ReactQuill from "react-quill";
import { Card, CardBody, Form, FormInput } from "shards-react";
import { t } from "../../i18n";

import "react-quill/dist/quill.snow.css";
import "../../assets/quill.css";

const Editor = ({ title, content, onTitleChange, onContentChange, invalid }) => (
  <Card small className="mb-3">
    <CardBody>
      <Form className="add-new-post" onSubmit={e => e.preventDefault()}>
        <FormInput
          size="lg"
          className="mb-3"
          placeholder={t("create.titlePh")}
          value={title}
          invalid={invalid}
          onChange={e => onTitleChange(e.target.value)}
        />
        {invalid && <small className="text-danger d-block mb-2">{t("create.titleRequired")}</small>}
        <ReactQuill
          className="add-new-post__editor mb-1"
          theme="snow"
          value={content}
          onChange={value => onContentChange(value)}
        />
      </Form>
    </CardBody>
  </Card>
);

export default Editor;
