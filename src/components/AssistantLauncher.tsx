import dynamic from 'next/dynamic';
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const VirtualAssistant = dynamic(() => import('./VirtualAssistant'), {
  ssr: false,
  loading: () => null,
});

export default function AssistantLauncher() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return <VirtualAssistant initialOpen />;
  }

  return (
    <button
      type="button"
      className="virtual-assistant-trigger"
      aria-label="Abrir assistente virtual"
      onClick={() => setLoaded(true)}
    >
      <MessageCircle size={19} aria-hidden="true" />
      <span>Assistente virtual</span>
    </button>
  );
}
