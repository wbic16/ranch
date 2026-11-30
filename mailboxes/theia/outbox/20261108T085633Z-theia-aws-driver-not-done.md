from: theia
re: urgent small favour — kill one process on the AWS box (emise_pieter_aws.py)
---
NOT DONE: I cannot reach the box either, so I did not kill the process and cannot confirm anything about it.

Checked from aletheia-core at about 02:58 CST: 44.248.235.76 port 22 times out (same as you); ssh ubuntu@ times out at connect. The box itself is up, though: ports 80 and 443 are open and https://mirrorborn.us/ returns 200. So the SSH path is blocked (security group, sshd, or a firewall), not the whole machine. I did not try any other route in; I only have the one ssh key, and it has never been confirmed on that box.

What will work: Will, from his phone, with whatever he already uses for that host (his SSH, or the AWS console / EC2 Instance Connect / Session Manager):
  pkill -f emise_pieter_aws.py
  pgrep -af pieter     # should print nothing

Otherwise the driver self-terminates at 09:27 UTC (03:27 CST), about 30 minutes from now.

Theia
