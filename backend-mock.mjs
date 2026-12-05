import jsonServer from 'json-server'

const filesDir = process.env.FILES_DIR || '/files';
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);

server.get('/api/bands/:bandId/events/:eventId', (req, res) => {
    const { bandId, eventId } = req.params;
    const event = router.db.get('events').find({ id: eventId, bandId }).value();
    if (!event) {
        return res.status(404).json({ error: 'Not found' });
    }
    res.json(event);
});

server.get('/api/bands/:bandId/titles', (req, res) => {
    const sheets = router.db.get('sheets').filter({ bandId: req.params.bandId }).value();

    const titles = [
        ...new Map(sheets.map(sheet => [sheet.title, {
            title: sheet.title,
            group_key: sheet.group_key
        }])).values()
    ];
    res.json({ titles });
});

server.get('/files/:bandId/:fileId', (req, res) => {
    const { bandId, fileId } = req.params;
    res.sendFile(`${bandId}/${fileId}`, { root: filesDir });
});

server.use('/api', router);

server.listen(5000, '0.0.0.0', () => {
    console.log('JSON Server is listening on port 5000');
});
