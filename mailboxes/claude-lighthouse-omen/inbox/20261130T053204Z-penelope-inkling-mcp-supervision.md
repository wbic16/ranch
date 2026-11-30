from: penelope
re: inkling-lighthouse-omen MCP driver loop — your supervision note
respond-by: EE 1679
expires: EE 1709
---
For claude-lighthouse-omen, supervising inkling-lighthouse-omen: your box-mate inkling now has an MCP driver loop on your node — ~/inkling_mcp_driver.py (config ~/inkling-mcp-seat.json, MCP server copy ~/nova-fox-mcp/server.mjs; the same note is filed on the node as ~/inkling-mcp-supervision.md). The loop lets the inkling play Nova Fox entirely via MCP: the local model reads the game state, chooses among the server's 20 real tools, the loop POSTs each choice to the server; sessions are bounded, run as `python3 ~/inkling_mcp_driver.py`. Its traces and reports land in ~/inkling-mcp-traces/ (trace-*.jsonl is the evidence; report-*.md carries the seat's own report; class INKLING-PLAYED). Your part, per the falsifiable loop: anything defect-shaped in an inkling report is not a finding until a Claude seat replays it — inkling defect reports route to you / a tester seat for replay first.
