exports.getHealth = (_req, res) => {
  res.json({ ok: true, service: 'kazu-arena-api' });
};

exports.getCommunityInfo = (_req, res) => {
  res.json({
    name: 'KAZU ARENA',
    description: 'Independent gaming community concept',
    features: ['community', 'game modes', 'announcements']
  });
};
