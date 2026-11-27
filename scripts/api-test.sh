#!/bin/bash
# API checks for /api/lead. Usage: bash scripts/api-test.sh http://localhost:3000
# Needs a running server whose GHL_WEBHOOK_URL points at the mock (npm run mock:webhook).
BASE=${1:-http://localhost:3000}
ORIGIN="$BASE"
pass=0; fail=0
uuid() { python3 -c 'import uuid;print(uuid.uuid4())'; }
body() { # $1 id, $2 guests, $3 budget, $4 timeframe, $5 extra json
cat <<J
{"submissionId":"$1","elapsedMs":45000,"eventType":"wedding","guests":"$2","timeframe":"$4","budget":"$3","callbackDay":"any","callbackTime":"morning","name":"Api Tester","email":"api.$1@example.com","phone":"07700 900456"$5}
J
}
post() { # $1 ip, $2 body, [$3 origin]
  curl -s -o /tmp/phf_resp -w "%{http_code}" -X POST "$BASE/api/lead" -H "Content-Type: application/json" -H "Origin: ${3:-$ORIGIN}" -H "X-Forwarded-For: $1" --data "$2"
}
check() { # name expected_code got_code [grep]
  local body=$(cat /tmp/phf_resp)
  if [ "$2" = "$3" ] && { [ -z "$4" ] || echo "$body" | grep -q "$4"; }; then echo "PASS  $1 ($3)"; pass=$((pass+1)); else echo "FAIL  $1 expected $2${4:+ + $4} got $3: $body"; fail=$((fail+1)); fi
}

id=$(uuid); c=$(post 10.0.0.1 "$(body $id 61-100 5k-10k 6-12m)"); check "qualified lead" 200 $c '"outcome":"qualified"'
c=$(post 10.0.0.1 "$(body $id 61-100 5k-10k 6-12m)"); check "same submissionId returns cached, no resend" 200 $c '"outcome":"qualified"'
id=$(uuid); c=$(post 10.0.0.2 "$(body $id 30-60 under-2k 3-6m)"); check "budget under minimum -> not_suitable" 200 $c '"outcome":"not_suitable"'
id=$(uuid); c=$(post 10.0.0.3 "$(body $id under-30 2k-5k 3-6m)"); check "guests under minimum -> needs_review" 200 $c '"outcome":"needs_review"'
id=$(uuid); c=$(post 10.0.0.4 "$(body $id 140-plus 10k-plus 12m-plus)"); check "over capacity -> needs_review" 200 $c '"outcome":"needs_review"'
id=$(uuid); soon=$(python3 -c 'import datetime;print((datetime.date.today()+datetime.timedelta(days=5)).isoformat())'); c=$(post 10.0.0.5 "$(body $id 61-100 5k-10k exact ",\"eventDate\":\"$soon\"")"); check "date in 5 days -> needs_review (short notice)" 200 $c '"outcome":"needs_review"'
id=$(uuid); c=$(post 10.0.0.6 "$(body $id 61-100 5k-10k exact ',"eventDate":"2020-01-01"')"); check "past date rejected" 400 $c 'eventDate'
id=$(uuid); c=$(post 10.0.0.7 "$(body $id 61-100 9999k 6-12m)"); check "unknown budget id rejected" 400 $c 'budget'
id=$(uuid); c=$(post 10.0.0.8 "$(body $id 61-100 5k-10k 6-12m | sed 's/07700 900456/123/')"); check "bad phone rejected" 400 $c '"phone"'
id=$(uuid); c=$(post 10.0.0.9 "$(body $id 61-100 5k-10k 6-12m | sed 's/api\.[^"]*@example.com/not-an-email/')"); check "bad email rejected" 400 $c '"email"'
id=$(uuid); c=$(post 10.0.0.10 "$(body $id 61-100 5k-10k 6-12m ',"website":"http://spam.example"')"); check "honeypot -> fake success" 200 $c '"conversion":false'
id=$(uuid); c=$(post 10.0.0.11 "$(body $id 61-100 5k-10k 6-12m | sed 's/"elapsedMs":45000/"elapsedMs":900/')"); check "too fast -> fake success" 200 $c '"conversion":false'
id=$(uuid); c=$(post 10.0.0.12 "$(body $id 61-100 5k-10k 6-12m)" "https://evil.example"); check "foreign origin blocked" 403 $c
c=$(curl -s -o /tmp/phf_resp -w "%{http_code}" -X POST "$BASE/api/lead" -H "Content-Type: application/json" --data '{}'); check "missing origin blocked" 403 $c
c=$(curl -s -o /tmp/phf_resp -w "%{http_code}" -X POST "$BASE/api/lead" -H "Content-Type: text/plain" -H "Origin: $ORIGIN" -H "X-Forwarded-For: 10.0.0.13" --data 'x'); check "wrong content type" 415 $c
c=$(post 10.0.0.14 "{not json"); check "malformed json" 400 $c
big=$(python3 -c 'print("{\"pad\":\"" + "a"*20000 + "\"}")'); c=$(post 10.0.0.15 "$big"); check "oversized body" 413 $c
# duplicate fingerprint: new submissionId, same email/phone/event/timeframe as an earlier success
id=$(uuid); first=$(body $id 61-100 5k-10k 6-12m); c=$(post 10.0.0.16 "$first"); check "fingerprint seed" 200 $c
id2=$(uuid); dup=$(echo "$first" | sed "s/\"submissionId\":\"$id\"/\"submissionId\":\"$id2\"/"); c=$(post 10.0.0.16 "$dup"); check "same person+event, new id -> deduped" 200 $c '"outcome":"qualified"'
# rate limit: 5 per 10 min per IP (fingerprint-unique bodies)
for n in 1 2 3; do id=$(uuid); post 10.9.9.9 "$(body $id 61-100 5k-10k 6-12m)" >/dev/null; done
id=$(uuid); c=$(post 10.9.9.9 "$(body $id 61-100 5k-10k 6-12m)"); check "4th from same IP ok" 200 $c
id=$(uuid); c=$(post 10.9.9.9 "$(body $id 61-100 5k-10k 6-12m)"); check "5th from same IP ok" 200 $c
id=$(uuid); c=$(post 10.9.9.9 "$(body $id 61-100 5k-10k 6-12m)"); check "6th from same IP rate limited" 429 $c 'rate_limited'
echo "== $pass passed, $fail failed"
