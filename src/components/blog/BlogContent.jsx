import React from 'react';
import Image from 'next/image';

export default function BlogContent({ content }) {
  if (content) {
    return (
      <div
        className="prose max-w-none text-[#1A1A1A] text-base sm:text-lg leading-relaxed space-y-6 sm:space-y-8"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return (
    <div className="prose max-w-none text-[#1A1A1A] text-base sm:text-lg leading-relaxed space-y-6 sm:space-y-8">
      
      <section id="executive-summary" className="scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0B3D2E] tracking-tight border-b border-[#D8EBDD] pb-2 mb-4 pt-4">
          Executive Summary & System Objectives
        </h2>
        <p className="text-[#5F6B63]">
          As modern production ecosystems move toward mandated transparent accounting models, global software operations require programmatic validation primitives. Enviroon balances the dynamic between business logic executions and active reforestation pipelines, converting transactional logs into verified tracking metrics.
        </p>
      </section>

      {/* Callout Info Box */}
      <div className="p-5 sm:p-6 bg-[#FFF9EC] border-l-4 border-[#F5B942] rounded-r-2xl my-6">
        <h4 className="text-sm font-bold uppercase tracking-wider text-[#0B3D2E] mb-1">
          System Optimization Compliance Alert
        </h4>
        <p className="text-sm text-[#5F6B63] m-0 font-medium">
          Beginning August 2026, global operations require all third-party environmental sourcing statements to be accompanied by automated REST API telemetry links.
        </p>
      </div>

      <section id="architectural-framework" className="scroll-mt-24">
        <h3 className="text-xl sm:text-2xl font-black text-[#1F7A4D] tracking-tight mb-3 pt-2">
          Architectural Framework & Multi-Spectral Sourcing
        </h3>
        <p className="text-[#5F6B63]">
          The core tracking infrastructure runs on a decoupled webhook pipeline. When an integrated payment checkout registers a completed conversion event, an atomic state machine updates regional nurseries to reserve land plots.
        </p>
        
        <ul className="list-disc pl-6 space-y-2 text-[#5F6B63] my-4">
          <li>Automated dispatch protocols prevent latency spikes during transactional surges.</li>
          <li>High-precision multi-spectral coordinate data streams clean analytical readouts.</li>
          <li>Hardware-backed logging guarantees immutable tracking information.</li>
        </ul>
      </section>

      {/* Embedded Rich Image */}
      <div className="my-8 space-y-2">
        <div className="relative w-full h-[200px] sm:h-[350px] rounded-2xl overflow-hidden border border-[#D8EBDD]">
          <Image 
            src="https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800&auto=format&fit=crop&q=80"
            alt="Data terminal reporting real-time system metrics."
            fill
            sizes="(max-w-1024px) 100vw, 840px"
            className="object-cover"
          />
        </div>
        <p className="text-xs text-center text-[#5F6B63] font-semibold italic">
          Figure 1.2: Real-time telemetry payload verification cycles inside the Enviroon validation dashboard.
        </p>
      </div>

      <section id="data-structures" className="scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0B3D2E] tracking-tight border-b border-[#D8EBDD] pb-2 mb-4 pt-4">
          Data Matrix Structures & Registry Records
        </h2>
        <p className="text-[#5F6B63]">
          We use strict validation constraints to guarantee data integrity across distributed nodes. The tracking framework serializes system payloads into a compact format before transmission, maximizing throughout across unstable IoT channels.
        </p>

        {/* Code Block */}
        <pre className="p-4 sm:p-5 bg-[#1A1A1A] text-[#EAF7EF] rounded-2xl text-xs sm:text-sm font-mono overflow-x-auto shadow-inner my-6">
{`{
  "tracking_id": "env_99281a_2026",
  "coordinates": ["45.1092-N", "122.6801-W"],
  "variant_species": "Pseudotsuga menziesii",
  "audit_hash": "0x8f3b20c1a9ee4a27d"
}`}
        </pre>

        <p className="text-[#5F6B63]">
          By converting coordinates to compressed strings, transmission overhead drops by 42%, enabling reliable communication even from remote field installation vectors.
        </p>

        {/* Quote Block */}
        <blockquote className="border-l-4 border-[#1F7A4D] bg-[#EAF7EF]/50 px-5 py-4 rounded-r-2xl my-6 italic text-[#0B3D2E] font-medium">
          "Clean operations are no longer an optional marketing position; structured software data pipelines form the foundation of global resource validation tracking."
        </blockquote>
      </section>

      <section id="regulatory-compliance" className="scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0B3D2E] tracking-tight border-b border-[#D8EBDD] pb-2 mb-4 pt-4">
          Regulatory Auditing & Verification Compliance Protocols
        </h2>
        <p className="text-[#5F6B63]">
          To meet global carbon reporting standards, automated pipelines must support thorough inspection routines. The platform implements an end-to-end verification design pattern:
        </p>

        <ol className="list-decimal pl-6 space-y-2 text-[#5F6B63] my-4">
          <li><strong>Verification Checksums:</strong> Webhooks must validate matching secure token hashes.</li>
          <li><strong>Geofence Filtering:</strong> Coordinates falling outside defined zones trigger warning flags.</li>
          <li><strong>Immutable Storage:</strong> Transaction logs are stored in write-once-read-many (WORM) storage pools.</li>
        </ol>
      </section>
    </div>
  );
}
