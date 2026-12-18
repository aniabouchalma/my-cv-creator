// A DOCX is a ZIP of XML files. Store the UTF-8 bytes without compression.
class DocArchive {
  constructor(files = [], prefix = "") {
    this.files = files;
    this.prefix = prefix;
  }
  folder(name) {
    return new DocArchive(this.files, this.prefix + name + "/");
  }
  file(name, text) {
    const enc = new TextEncoder();
    this.files.push([enc.encode(this.prefix + name), enc.encode(text)]);
  }
  generateAsync({ mimeType }) {
    const short = (n) => [n & 255, (n >>> 8) & 255],
      long = (n) => [...short(n), ...short(n >>> 16)];
    const parts = [],
      directory = [];
    let offset = 0,
      length = 0;
    for (const [name, data] of this.files) {
      let crc = -1;
      for (const byte of data) {
        crc ^= byte;
        for (let i = 0; i < 8; i++)
          crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
      }
      const common = [
        20,
        0,
        0,
        8,
        0,
        0,
        0,
        0,
        33,
        0,
        ...long(~crc),
        ...long(data.length),
        ...long(data.length),
        ...short(name.length),
        0,
        0,
      ];
      const header = new Uint8Array([80, 75, 3, 4, ...common, ...name]);
      const entry = new Uint8Array([
        80,
        75,
        1,
        2,
        20,
        0,
        ...common,
        ...Array(10).fill(0),
        ...long(offset),
        ...name,
      ]);
      parts.push(header, data);
      directory.push(entry);
      offset += header.length + data.length;
      length += entry.length;
    }
    const count = short(directory.length);
    const end = new Uint8Array([
      80,
      75,
      5,
      6,
      0,
      0,
      0,
      0,
      ...count,
      ...count,
      ...long(length),
      ...long(offset),
      0,
      0,
    ]);
    return new Blob([...parts, ...directory, end], { type: mimeType });
  }
}
