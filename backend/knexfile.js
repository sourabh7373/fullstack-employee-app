module.exports = {
  development: {
    client: 'better-sqlite3',
    connection: {
      filename: __dirname + '/dev.sqlite3'
    },
    useNullAsDefault: true
  }
};
