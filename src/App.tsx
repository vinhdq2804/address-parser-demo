import { useState, type SetStateAction } from "react";

// Import package thật của bạn
import { addressParser } from "./dist/services/addressParser";
import { type ParsedAddress } from "./dist/types";

export default function App() {
  const [address, setAddress] = useState("");
  const [result, setResult] = useState<ParsedAddress | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<
    Array<{ address: string; result: ParsedAddress; timestamp: number }>
  >([]);

  const sampleAddresses = [
    "214 ni sư huỳnh liên, p. Bảy hiền",
    "123 Nguyễn Huệ, Phường Bến Nghé, TP.HCM",
    "45 Lê Lợi, An Đông",
    "78 Trần Hưng Đạo, Phường Ba Đình, Hà Nội",
  ];

  const handleParse = async () => {
    if (!address.trim()) return;

    setLoading(true);
    try {
      // Sử dụng package thật:
      // const parsed = await addressParser.parse(address);

      // Demo với mock:
      const parsed = await addressParser.parse(address);

      setResult(parsed);

      setHistory((prev) => [
        { address, result: parsed, timestamp: Date.now() },
        ...prev.slice(0, 4),
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Lỗi không xác định";
      setResult({
        success: false,
        message: errorMessage,
        result: null,
        raw_input: address,
      });
    } finally {
      setLoading(false);
    }
  };

  const loadSample = (sample: SetStateAction<string>) => {
    setAddress(sample);
    setResult(null);
  };

  const clearAll = () => {
    setAddress("");
    setResult(null);
  };

  const handleKeyPress = (e: { key: string }) => {
    if (e.key === "Enter" && !loading) {
      handleParse();
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Đã copy vào clipboard!");
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-2xl mb-4 shadow-lg">
            <span className="text-4xl">🏠</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            Address Parser
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Phân tích địa chỉ Việt Nam theo đơn vị hành chính 2 cấp mới
          </p>
        </header>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 border border-gray-100">
          {/* Input Section */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
              Nhập địa chỉ
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="VD: 214 ni sư huỳnh liên, p. Bảy hiền"
                className="flex-1 px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-gray-900 placeholder-gray-400"
                disabled={loading}
              />
              <button
                onClick={handleParse}
                disabled={loading || !address.trim()}
                className="px-8 py-4 bg-linear-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="inline-block w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></span>
                    Đang xử lý...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <span>🔍</span> Parse
                  </span>
                )}
              </button>
              {address && !loading && (
                <button
                  onClick={clearAll}
                  className="px-5 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all"
                >
                  <span className="text-xl">✕</span>
                </button>
              )}
            </div>
          </div>

          {/* Sample Addresses */}
          <div className="mb-8">
            <p className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
              Địa chỉ mẫu
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sampleAddresses.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => loadSample(sample)}
                  className="px-4 py-3 bg-linear-to-r from-gray-50 to-gray-100 hover:from-blue-50 hover:to-blue-100 text-gray-700 hover:text-blue-700 text-left text-sm rounded-xl transition-all border border-gray-200 hover:border-blue-300 hover:shadow-md"
                >
                  <span className="font-mono">{sample}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
              <p className="text-lg text-gray-600 font-medium">
                Đang phân tích địa chỉ...
              </p>
            </div>
          )}

          {/* Result Section */}
          {!loading && result && (
            <div className="space-y-6 animate-fadeIn">
              {/* Status Banner */}
              <div
                className={`p-5 rounded-2xl border-2 ${
                  result.success
                    ? "bg-linear-to-r from-green-50 to-emerald-50 border-green-300"
                    : "bg-linear-to-r from-red-50 to-rose-50 border-red-300"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        result.success ? "bg-green-500" : "bg-red-500"
                      }`}
                    >
                      <span className="text-2xl">
                        {result.success ? "✓" : "✗"}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-xl font-bold mb-1 ${
                        result.success ? "text-green-900" : "text-red-900"
                      }`}
                    >
                      {result.success ? "Parse thành công!" : "Parse thất bại"}
                    </h3>
                    <p
                      className={`text-sm ${
                        result.success ? "text-green-700" : "text-red-700"
                      }`}
                    >
                      {result.message}
                    </p>
                  </div>
                </div>
              </div>

              {/* Main Result Card */}
              {result.result && (
                <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                    <span className="text-2xl">📍</span>
                    <span>Kết quả phân tích</span>
                  </h3>

                  <div className="space-y-4">
                    {/* Street */}
                    {result.result.street && (
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <p className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">
                          Địa chỉ chi tiết
                        </p>
                        <p className="text-xl font-bold text-gray-900">
                          {result.result.street}
                        </p>
                      </div>
                    )}

                    {/* Commune */}
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <p className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">
                        Phường / Xã
                      </p>
                      <p className="text-xl font-bold text-gray-900 mb-1">
                        {result.result.commune_name}
                      </p>
                      <p className="text-sm text-gray-600 font-mono">
                        Mã: {result.result.commune_code}
                      </p>
                    </div>

                    {/* Province */}
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <p className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">
                        Tỉnh / Thành phố
                      </p>
                      <p className="text-xl font-bold text-gray-900 mb-1">
                        {result.result.province_name}
                      </p>
                      <p className="text-sm text-gray-600 font-mono">
                        Mã: {result.result.province_code}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* JSON Output */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="flex items-center justify-between px-6 py-4 bg-gray-800 border-b border-gray-700">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wide">
                    JSON Response
                  </h3>
                  <button
                    onClick={() =>
                      copyToClipboard(JSON.stringify(result, null, 2))
                    }
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    <span>📋</span> Copy
                  </button>
                </div>
                <pre className="p-6 text-sm text-green-400 overflow-x-auto font-mono">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* History Section */}
        {history.length > 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span className="text-3xl">📜</span>
              <span>Lịch sử tìm kiếm</span>
              <span className="ml-auto text-sm font-normal text-gray-500">
                {history.length} mục
              </span>
            </h2>

            <div className="space-y-3">
              {history.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setAddress(item.address);
                    setResult(item.result);
                  }}
                  className="w-full text-left p-4 bg-linear-to-r from-gray-50 to-gray-100 hover:from-blue-50 hover:to-blue-100 rounded-xl transition-all border-2 border-gray-200 hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <p className="text-sm font-mono text-gray-700 flex-1">
                      {item.address}
                    </p>
                    <span
                      className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${
                        item.result.success
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.result.success ? "✓ Success" : "✗ Failed"}
                    </span>
                  </div>
                  {item.result.result && (
                    <p className="text-sm text-gray-600">
                      →{" "}
                      <span className="font-semibold text-gray-900">
                        {item.result.result.commune_name}
                      </span>
                      , {item.result.result.province_name}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500 text-sm space-y-2">
          <p className="font-medium">
            Built with React + Vite + TypeScript + Tailwind CSS v4
          </p>
          <p>Address Parser Package • Đơn vị hành chính 2 cấp Việt Nam</p>
        </footer>
      </div>
    </div>
  );
}
