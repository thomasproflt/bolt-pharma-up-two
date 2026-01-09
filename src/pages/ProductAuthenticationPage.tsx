import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ShieldCheck,
  CheckCircle,
  XCircle,
  AlertCircle,
  QrCode,
  Camera
} from "lucide-react";
import { verifyAndConsumeCode } from "@/services/verifyCode.service";
import { QRScanner } from "@/components/QRScanner";

export const ProductAuthenticationPage = () => {
  const [searchParams] = useSearchParams();
  const [code, setCode] = useState("");
  const [showScanner, setShowScanner] = useState(false);
  const [result, setResult] = useState<{
    status: "success" | "error" | "invalid" | "alreadyVerified" | null;
    message: string;
    product?: string;
    category?: string;
    verifyCount?: number;
    maxVerifications?: number;
  }>({
    status: null,
    message: ""
  });

  useEffect(() => {
    const urlCode = searchParams.get("code");
    if (urlCode) {
      const codeToVerify = urlCode.toUpperCase();
      setCode(codeToVerify);
      handleVerifyCode(codeToVerify);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleVerifyCode = async (codeToVerify: string) => {
    if (codeToVerify.length < 6) {
      setResult({
        status: "invalid",
        message: "Invalid authentication code format."
      });
      return;
    }

    const response = await verifyAndConsumeCode(codeToVerify);

    if (response.status === "success") {
      setResult({
        status: "success",
        message: `This authentication code is valid for the product "${response.product}" under the "${response.category}" category. Verification ${response.verifyCount} of ${response.maxVerifications}.`,
        product: response.product,
        category: response.category,
        verifyCount: response.verifyCount,
        maxVerifications: response.maxVerifications
      });
    }

    if (response.status === "success") {
      setResult({
        status: "success",
        message: "Authentication successful.",
        product: response.product,
        category: response.category,
        verifyCount: response.verifyCount,
        maxVerifications: response.maxVerifications
      });
    }

    if (response.status === "alreadyVerified") {
      setResult({
        status: "alreadyVerified",
        message: "This authentication code has reached its maximum number of verifications.",
        product: response.product,
        category: response.category,
        verifyCount: response.verifyCount,
        maxVerifications: response.maxVerifications
      });
    }

    if (response.status === "invalid") {
      setResult({
        status: "invalid",
        message: "Code not found in the system."
      });
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    handleVerifyCode(code);
  };

  const handleScanSuccess = (scannedCode: string) => {
    let extractedCode = scannedCode;

    try {
      const url = new URL(scannedCode);
      const codeParam = url.searchParams.get("code");
      if (codeParam) {
        extractedCode = codeParam;
      }
    } catch {
      // not a URL
    }

    setCode(extractedCode.toUpperCase());
    setShowScanner(false);
    handleVerifyCode(extractedCode.toUpperCase());
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-14">
        {/* MAIN CONSOLE */}
        <section className="space-y-12">
          {/* HEADER */}
          <header className="border-b border-gray-200 pb-8 space-y-3">
            <span className="text-xs uppercase tracking-[0.45em] text-gray-500">
              Product Authentication System
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">
              Official Verification Console
            </h1>
            <p className="max-w-2xl text-gray-600 text-base leading-relaxed">
              This portal verifies the authenticity of Bolt Pharma products using
              a secure, single-use laboratory-issued authentication code. Each
              code is uniquely tracked and permanently recorded after
              validation.
            </p>
          </header>

          {/* VERIFICATION PANEL */}
          <div className="bg-white border border-gray-200 shadow-sm p-10 space-y-8">
            <form onSubmit={handleVerify} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.35em] text-gray-500 mb-3">
                  Authentication Code
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="ENTER CODE"
                  className="w-full border-b border-gray-400 bg-transparent px-2 py-4
                  text-2xl font-mono tracking-[0.35em] text-center
                  focus:outline-none focus:border-purple-700 transition"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowScanner(true)}
                  className="flex-1 border border-gray-300 text-gray-800
                  py-3 text-sm font-semibold hover:bg-gray-50 transition
                  flex items-center justify-center gap-2"
                >
                  <Camera className="h-5 w-5" />
                  Scan Code
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-purple-700 text-white
                  py-3 text-sm font-semibold hover:bg-purple-800 transition
                  flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="h-5 w-5" />
                  Verify Authenticity
                </button>
              </div>
            </form>

            {result.status && (
              <div
                className={`border-l-4 p-5 ${result.status === "success"
                  ? "border-green-600 bg-green-50"
                  : result.status === "error"
                    ? "border-red-600 bg-red-50"
                    : result.status === "alreadyVerified"
                      ? "border-orange-600 bg-orange-50"
                      : "border-yellow-600 bg-yellow-50"
                  }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex gap-3 items-start">
                    {result.status === "success" && (
                      <CheckCircle className="text-green-600 mt-0.5" />
                    )}
                    {result.status === "alreadyVerified" && (
                      <AlertCircle className="text-orange-600 mt-0.5" />
                    )}
                    {result.status === "invalid" && (
                      <AlertCircle className="text-yellow-600 mt-0.5" />
                    )}

                    <p className="text-sm font-medium text-gray-800">
                      {result.message}
                    </p>
                  </div>

                  {(result.product || result.category) && (
                    <div className="ml-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      {result.product && (
                        <div>
                          <p className="text-xs uppercase tracking-wide text-gray-400">
                            Product
                          </p>
                          <p className="font-semibold text-gray-900">
                            {result.product}
                          </p>
                        </div>
                      )}

                      {result.category && (
                        <div>
                          <p className="text-xs uppercase tracking-wide text-gray-400">
                            Category
                          </p>
                          <p className="font-semibold text-gray-900">
                            {result.category}
                          </p>
                        </div>
                      )}

                      {result.verifyCount !== undefined && (
                        <div className="sm:col-span-2">
                          <p className="text-xs uppercase tracking-wide text-gray-400">
                            Verification Usage
                          </p>
                          <p className="font-medium text-gray-800">
                            {result.verifyCount} of {result.maxVerifications} verifications used
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* PROCESS STEPS */}
          <div className="grid md:grid-cols-4 gap-6">
            {[
              "Locate the authentication label on the packaging.",
              "Scan the QR code or access this portal directly.",
              "Enter the alphanumeric authentication code.",
              "Receive official validation from our system."
            ].map((text, index) => (
              <div
                key={index}
                className="border border-gray-200 p-5 bg-white"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-gray-400">
                  Step {index + 1}
                </p>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* NOTICE */}
          <div className="border border-yellow-300 bg-yellow-50 p-6">
            <div className="flex gap-3">
              <AlertCircle className="text-yellow-700" />
              <div>
                <p className="font-semibold text-yellow-900 text-sm">
                  Compliance Notice
                </p>
                <p className="text-sm text-yellow-800 mt-1">
                  Invalid or missing authentication codes may indicate
                  counterfeit risk. Please report issues to{" "}
                  <a
                    href="mailto:verify@boltpharma.com"
                    className="underline font-medium"
                  >
                    verify@boltpharma.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SIDEBAR */}
        <aside className="space-y-8">
          <div className="border border-gray-200 bg-white p-6 space-y-6">
            <div className="text-right">
              <p className="text-xs uppercase tracking-[0.4em] text-gray-400">
                Production Lot
              </p>
              <p className="text-lg font-semibold text-gray-900 mt-1">
                QA4592
              </p>
            </div>

            <div className="text-center space-y-4">
              <QrCode className="mx-auto h-14 w-14 text-purple-700" />
              <p className="text-sm text-gray-500">
                Serialized authentication label
              </p>
            </div>
          </div>

          <div className="bg-purple-700 text-white p-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/70">
              Verification Purpose
            </p>
            <p className="text-base leading-relaxed font-medium">
              This system protects patients, distributors, and partners by
              ensuring product integrity and eliminating counterfeit
              distribution channels.
            </p>
          </div>
        </aside>
      </div>

      {showScanner && (
        <QRScanner
          onScanSuccess={handleScanSuccess}
          onClose={() => setShowScanner(false)}
        />
      )}
    </div>
  );
};
