"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  FormField,
  Modal,
  Skeleton,
  Spinner,
  useToast,
} from "@/components/ui";

export default function ComponentsPage() {
  const [open, setOpen] = useState(false);
  const toast = useToast();
  return (
    <div className="page-wrap preview">
      <div className="eyebrow">BOOKWISE</div>
      <h1 className="tracking-tight">Component preview</h1>
      <p>Reusable interface elements and interaction states.</p>
      <div className="preview-grid">
        <Card>
          <h2>Buttons</h2>
          <div className="row">
            <Button onClick={() => toast("Action completed")}>
              Primary action
            </Button>
            <Button variant="secondary" onClick={() => setOpen(true)}>
              Open modal
            </Button>
            <Button
              variant="danger"
              onClick={() => toast("Danger action preview")}
            >
              Danger
            </Button>
          </div>
        </Card>
        <Card>
          <h2>Form field</h2>
          <FormField label="Email address" id="preview-email">
            <input
              id="preview-email"
              type="email"
              placeholder="you@example.com"
            />
          </FormField>
          <FormField
            label="Required field"
            id="preview-error"
            error="Please enter a name."
          >
            <input
              id="preview-error"
              aria-invalid="true"
              aria-describedby="preview-error-error"
            />
          </FormField>
        </Card>
        <Card>
          <h2>Status badges</h2>
          <div className="row">
            <Badge>Neutral</Badge>
            <Badge status="success">Confirmed</Badge>
            <Badge status="pending">Pending</Badge>
            <Badge status="danger">Cancelled</Badge>
          </div>
        </Card>
        <Card>
          <h2>Loading and empty states</h2>
          <div className="row">
            <Spinner />
            <span>Loading</span>
          </div>
          <Skeleton />
          <EmptyState title="No appointments yet">
            Your appointments will appear here.
          </EmptyState>
        </Card>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Example dialog">
        <p>This dialog supports keyboard navigation and Escape.</p>
      </Modal>
    </div>
  );
}
