const { Parser } = require('json2csv');

// Convert array of objects → CSV string using given fields
const toCSV = (data, fields, filename) => {
  if (!data || data.length === 0) {
    const p = new Parser({ fields });
    return { csv: p.parse([]), filename };
  }
  const parser = new Parser({ fields });
  return { csv: parser.parse(data), filename };
};

module.exports = { toCSV };